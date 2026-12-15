import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

interface ThreeLogoCanvasProps {
  /** Change this number to set the logo spinning */
  spinSignal: number;
}

type Point = { x: number; y: number };

interface TracedLogo {
  shapes: THREE.Shape[];
  height: number;
}

// Global cache of the traced outline so remounts don't re-trace the image
let cachedLogo: TracedLogo | null = null;

// Resolution (in grid cells) the letters are traced at
const TRACE_HEIGHT = 360;
const TRACE_PADDING = 2;

// Marching squares: for each case, pairs of cell edges joined by a segment.
// Edges: 0 = top, 1 = right, 2 = bottom, 3 = left
const MS_SEGMENTS: number[][][] = [
  [], [[3, 2]], [[2, 1]], [[3, 1]],
  [[0, 1]], [[0, 1], [3, 2]], [[0, 2]], [[0, 3]],
  [[0, 3]], [[0, 2]], [[0, 3], [2, 1]], [[0, 1]],
  [[3, 1]], [[1, 2]], [[3, 2]], [],
];

const traceContours = (field: Float32Array, w: number, h: number): Point[][] => {
  const vOffset = w * h;
  const inside = (x: number, y: number) => (field[y * w + x] >= 0.5 ? 1 : 0);

  const edgeId = (x: number, y: number, edge: number) => {
    switch (edge) {
      case 0: return y * w + x;
      case 1: return vOffset + y * w + x + 1;
      case 2: return (y + 1) * w + x;
      default: return vOffset + y * w + x;
    }
  };

  // Where the 0.5 iso-line crosses an edge, interpolated between corner values
  const edgePoint = (id: number): Point => {
    if (id < vOffset) {
      const x = id % w;
      const y = Math.floor(id / w);
      const a = field[y * w + x];
      const b = field[y * w + x + 1];
      return { x: x + (0.5 - a) / (b - a), y };
    }
    const local = id - vOffset;
    const x = local % w;
    const y = Math.floor(local / w);
    const a = field[y * w + x];
    const b = field[(y + 1) * w + x];
    return { x, y: y + (0.5 - a) / (b - a) };
  };

  const adjacency = new Map<number, number[]>();
  const link = (a: number, b: number) => {
    const listA = adjacency.get(a);
    if (listA) listA.push(b); else adjacency.set(a, [b]);
    const listB = adjacency.get(b);
    if (listB) listB.push(a); else adjacency.set(b, [a]);
  };

  for (let y = 0; y < h - 1; y++) {
    for (let x = 0; x < w - 1; x++) {
      const index =
        inside(x, y) * 8 + inside(x + 1, y) * 4 + inside(x + 1, y + 1) * 2 + inside(x, y + 1);
      for (const [e1, e2] of MS_SEGMENTS[index]) {
        link(edgeId(x, y, e1), edgeId(x, y, e2));
      }
    }
  }

  // Walk the edge graph into closed loops
  const visited = new Set<number>();
  const loops: Point[][] = [];
  for (const start of adjacency.keys()) {
    if (visited.has(start)) continue;
    const loop: Point[] = [];
    let current: number | undefined = start;
    while (current !== undefined) {
      visited.add(current);
      loop.push(edgePoint(current));
      current = adjacency.get(current)!.find((next) => !visited.has(next));
    }
    if (loop.length > 8) loops.push(loop);
  }
  return loops;
};

// Ramer–Douglas–Peucker simplification of an open polyline
const simplify = (points: Point[], tolerance: number): Point[] => {
  if (points.length < 3) return points;
  const first = points[0];
  const last = points[points.length - 1];
  const dx = last.x - first.x;
  const dy = last.y - first.y;
  const length = Math.hypot(dx, dy) || 1;
  let maxDistance = 0;
  let maxIndex = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const distance = Math.abs(dy * (points[i].x - first.x) - dx * (points[i].y - first.y)) / length;
    if (distance > maxDistance) {
      maxDistance = distance;
      maxIndex = i;
    }
  }
  if (maxDistance <= tolerance) return [first, last];
  const left = simplify(points.slice(0, maxIndex + 1), tolerance);
  const right = simplify(points.slice(maxIndex), tolerance);
  return left.slice(0, -1).concat(right);
};

const simplifyLoop = (loop: Point[], tolerance: number): Point[] => {
  // Split the loop at the point farthest from its start, simplify both halves
  let farIndex = 0;
  let farDistance = 0;
  loop.forEach((p, i) => {
    const d = Math.hypot(p.x - loop[0].x, p.y - loop[0].y);
    if (d > farDistance) {
      farDistance = d;
      farIndex = i;
    }
  });
  const a = simplify(loop.slice(0, farIndex + 1), tolerance);
  const b = simplify([...loop.slice(farIndex), loop[0]], tolerance);
  return a.slice(0, -1).concat(b.slice(0, -1));
};

const polygonArea = (loop: Point[]) => {
  let area = 0;
  for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
    area += (loop[j].x - loop[i].x) * (loop[j].y + loop[i].y);
  }
  return Math.abs(area / 2);
};

const containsPoint = (loop: Point[], p: Point) => {
  let isInside = false;
  for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
    const a = loop[i];
    const b = loop[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) {
      isInside = !isInside;
    }
  }
  return isInside;
};

// Turn the logo bitmap into vector shapes (outlines + holes) for extrusion
const traceLogo = (img: HTMLImageElement): TracedLogo | null => {
  // Pass 1: find the bounding box of the dark letters on a small copy
  const probeScale = Math.min(1, 1000 / img.width);
  const probe = document.createElement('canvas');
  probe.width = Math.round(img.width * probeScale);
  probe.height = Math.round(img.height * probeScale);
  const probeCtx = probe.getContext('2d', { willReadFrequently: true });
  if (!probeCtx) return null;
  probeCtx.drawImage(img, 0, 0, probe.width, probe.height);
  const probeData = probeCtx.getImageData(0, 0, probe.width, probe.height).data;

  let minX = probe.width, minY = probe.height, maxX = -1, maxY = -1;
  for (let y = 0; y < probe.height; y++) {
    for (let x = 0; x < probe.width; x++) {
      const i = (y * probe.width + x) * 4;
      const luminance = (probeData[i] + probeData[i + 1] + probeData[i + 2]) / 3;
      if (probeData[i + 3] > 128 && luminance < 128) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return null;

  // Pass 2: render the cropped letters at trace resolution as a darkness field
  const srcX = (minX - 1) / probeScale;
  const srcY = (minY - 1) / probeScale;
  const srcW = (maxX - minX + 3) / probeScale;
  const srcH = (maxY - minY + 3) / probeScale;
  const scale = TRACE_HEIGHT / srcH;
  const w = Math.round(srcW * scale) + TRACE_PADDING * 2;
  const h = TRACE_HEIGHT + TRACE_PADDING * 2;

  const grid = document.createElement('canvas');
  grid.width = w;
  grid.height = h;
  const ctx = grid.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, srcX, srcY, srcW, srcH, TRACE_PADDING, TRACE_PADDING, w - TRACE_PADDING * 2, TRACE_HEIGHT);
  const data = ctx.getImageData(0, 0, w, h).data;

  const field = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const luminance = (data[i * 4] + data[i * 4 + 1] + data[i * 4 + 2]) / (3 * 255);
    field[i] = 1 - luminance;
  }
  // Keep the border empty so every contour closes
  for (let x = 0; x < w; x++) field[x] = field[(h - 1) * w + x] = 0;
  for (let y = 0; y < h; y++) field[y * w] = field[y * w + w - 1] = 0;

  const loops = traceContours(field, w, h)
    .map((loop) => simplifyLoop(loop, 0.3))
    .filter((loop) => loop.length > 4 && polygonArea(loop) > 20);

  // Even nesting depth = solid outline, odd = hole in its smallest container
  const toVector = (p: Point) => new THREE.Vector2(p.x, h - p.y);
  const depthOf = loops.map((loop) => loops.filter((other) => other !== loop && containsPoint(other, loop[0])).length);
  const shapes = new Map<Point[], THREE.Shape>();
  loops.forEach((loop, i) => {
    if (depthOf[i] % 2 === 0) shapes.set(loop, new THREE.Shape(loop.map(toVector)));
  });
  loops.forEach((loop, i) => {
    if (depthOf[i] % 2 === 0) return;
    const parent = loops
      .filter((other, j) => depthOf[j] === depthOf[i] - 1 && containsPoint(other, loop[0]))
      .sort((a, b) => polygonArea(a) - polygonArea(b))[0];
    const shape = parent && shapes.get(parent);
    if (shape) shape.holes.push(new THREE.Path(loop.map(toVector)));
  });

  return { shapes: [...shapes.values()], height: TRACE_HEIGHT };
};

// Speeds are in radians per second
const IDLE_SPEED = 0.45;
const DRAG_SPEED = 0.008; // radians per pixel

export const ThreeLogoCanvas: React.FC<ThreeLogoCanvasProps> = ({ spinSignal }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0, time: 0 });
  const velocityRef = useRef({ x: 0, y: IDLE_SPEED });

  useEffect(() => {
    if (spinSignal > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      velocityRef.current = { x: 0, y: 14 };
    }
  }, [spinSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 100);
    camera.position.set(0, 0, 16);

    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.MeshPhysicalMaterial | null = null;
    let disposed = false;

    // Throws when WebGL is unavailable; the error boundary shows the flat logo
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    scene.environmentIntensity = 0.55;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(-3, 5, 6);
    scene.add(keyLight);

    const group = new THREE.Group();
    group.rotation.set(0.08, -0.45, 0);
    groupRef.current = group;
    scene.add(group);

    // Size the logo (1 unit tall, LOGO_ASPECT wide) to fill the stage
    const LOGO_ASPECT = 1.22;
    const fit = () => {
      const { clientWidth: width, clientHeight: height } = container;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      const viewHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const viewWidth = viewHeight * camera.aspect;
      group.scale.setScalar(Math.min(viewHeight * 0.78, (viewWidth * 0.9) / LOGO_ASPECT));
    };

    // Extrude the traced outline into a thick, rounded solid
    const setupMesh = ({ shapes, height }: TracedLogo) => {
      const extruded = new THREE.ExtrudeGeometry(shapes, {
        depth: height * 0.08,
        bevelEnabled: true,
        bevelThickness: height * 0.045,
        bevelSize: height * 0.016,
        bevelSegments: isMobile ? 5 : 8,
        curveSegments: 1,
      });
      extruded.center();
      geometry = toCreasedNormals(extruded, THREE.MathUtils.degToRad(35));
      extruded.dispose();

      // Keep the flat front/back faces perfectly flat so reflections don't show triangles
      const positions = geometry.getAttribute('position');
      const normals = geometry.getAttribute('normal');
      const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
      for (let i = 0; i < positions.count; i += 3) {
        a.fromBufferAttribute(positions, i);
        b.fromBufferAttribute(positions, i + 1);
        c.fromBufferAttribute(positions, i + 2);
        const faceNormal = c.sub(b).cross(a.sub(b)).normalize();
        if (Math.abs(faceNormal.z) > 0.999) {
          const z = Math.sign(faceNormal.z);
          for (let v = 0; v < 3; v++) normals.setXYZ(i + v, 0, 0, z);
        }
      }
      normals.needsUpdate = true;

      material = new THREE.MeshPhysicalMaterial({
        color: 0x0c0a0b,
        roughness: 0.42,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.scale.setScalar(1 / height);
      group.add(mesh);
    };

    if (cachedLogo) {
      setupMesh(cachedLogo);
    } else {
      const img = new Image();
      img.onload = () => {
        if (disposed) return;
        cachedLogo = traceLogo(img);
        if (cachedLogo) setupMesh(cachedLogo);
      };
      img.src = '/assets/betryd.png';
    }

    let frame = 0;
    let lastTime = performance.now();
    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      const dt = Math.min(Math.max(now - lastTime, 0) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current) {
        const velocity = velocityRef.current;
        group.rotation.y += velocity.y * dt;
        group.rotation.x += velocity.x * dt;

        // Ease back to the idle spin, and level out any tilt
        const ease = 1 - Math.exp(-1.8 * dt);
        velocity.y += ((reducedMotion.matches ? 0 : IDLE_SPEED) - velocity.y) * ease;
        velocity.x += (0 - velocity.x) * ease;
        group.rotation.x += (0.08 - group.rotation.x) * ease;
      }

      renderer.render(scene, camera);
    };

    fit();
    const resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(container);
    frame = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      renderer.domElement.remove();
      geometry?.dispose();
      material?.dispose();
      environment.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    velocityRef.current = { x: 0, y: 0 };
    lastPointerRef.current = { x: e.clientX, y: e.clientY, time: e.timeStamp };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const group = groupRef.current;
    if (!isDraggingRef.current || !group) return;
    const last = lastPointerRef.current;
    const dx = (e.clientX - last.x) * DRAG_SPEED;
    const dy = (e.clientY - last.y) * DRAG_SPEED;
    const seconds = Math.max(e.timeStamp - last.time, 8) / 1000;

    group.rotation.y += dx;
    group.rotation.x = THREE.MathUtils.clamp(group.rotation.x + dy, -0.9, 0.9);
    velocityRef.current = {
      x: THREE.MathUtils.clamp(dy / seconds, -4, 4),
      y: THREE.MathUtils.clamp(dx / seconds, -16, 16),
    };
    lastPointerRef.current = { x: e.clientX, y: e.clientY, time: e.timeStamp };
  };

  const handlePointerEnd = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      ref={mountRef}
      className="logo"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    />
  );
};
