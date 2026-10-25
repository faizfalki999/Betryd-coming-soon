import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { sounds } from '../utils/audio';

interface ThreeLogoCanvasProps {
  onLogoClick: () => void;
  isModalOpen: boolean;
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

export const ThreeLogoCanvas: React.FC<ThreeLogoCanvasProps> = ({
  onLogoClick,
  isModalOpen,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  // Interaction refs
  const isPointerDownRef = useRef(false);
  const pointerStartPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const previousPointerPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const angularVelocityRef = useRef<{ x: number; y: number }>({ x: 0, y: 0.008 });
  const logoGroupRef = useRef<THREE.Group | null>(null);

  // Rotation & spin tracking refs
  const accumulatedRotationRef = useRef(0);
  const lastRotationYRef = useRef(0);
  const lastRotationXRef = useRef(0);
  const hasTriggeredRef = useRef(false);

  const isModalOpenRef = useRef(isModalOpen);
  const onLogoClickRef = useRef(onLogoClick);

  useEffect(() => {
    isModalOpenRef.current = isModalOpen;
    onLogoClickRef.current = onLogoClick;

    if (!isModalOpen) {
      accumulatedRotationRef.current = 0;
      hasTriggeredRef.current = false;
    }
  }, [isModalOpen, onLogoClick]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Mobile detection for WebGL performance tuning
    const isMobile = window.innerWidth < 768;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#ffffff');

    // Camera setup
    const aspect = container.clientWidth / container.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    camera.position.set(0, 0, 7.5);
    
    let logoGeometry: THREE.BufferGeometry | null = null;
    let logoMaterial: THREE.MeshPhysicalMaterial | null = null;
    let disposed = false;

    // High performance WebGL renderer tuning
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
        precision: isMobile ? 'mediump' : 'highp',
      });
    } catch (e) {
      console.error('Failed to create WebGLRenderer:', e);
      throw new Error('WebGL failed to initialize on this device.');
    }
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    // Clear element
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting: studio environment for reflections, plus a key and rim light for form
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    scene.environmentIntensity = 0.25;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(3, 4, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xffffff, 1.0);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    // Create 3D Logo Group
    const logoGroup = new THREE.Group();
    logoGroupRef.current = logoGroup;
    scene.add(logoGroup);

    // Extrude the traced outline into a bevelled solid
    const setupMesh = ({ shapes, height }: TracedLogo) => {
      const geometry = new THREE.ExtrudeGeometry(shapes, {
        depth: height * 0.07,
        bevelEnabled: true,
        bevelThickness: height * 0.018,
        bevelSize: height * 0.012,
        bevelSegments: isMobile ? 4 : 7,
        curveSegments: 1,
      });
      geometry.center();

      // Smooth the curved sides while keeping the face/bevel edge crisp
      logoGeometry = toCreasedNormals(geometry, THREE.MathUtils.degToRad(35));
      geometry.dispose();

      // Keep the flat front/back faces perfectly flat so reflections don't show triangles
      const positions = logoGeometry.getAttribute('position');
      const normals = logoGeometry.getAttribute('normal');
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

      logoMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x101010,
        metalness: 0,
        roughness: 0.9,
      });

      const mesh = new THREE.Mesh(logoGeometry, logoMaterial);
      const logoHeight = isMobile ? 1.8 : 2.1;
      mesh.scale.setScalar(logoHeight / height);
      logoGroup.add(mesh);
    };

    // Use cached outline if already traced
    if (cachedLogo) {
      setupMesh(cachedLogo);
    } else {
      const img = new Image();
      img.src = '/assets/betryd.png';
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        if (disposed) return;
        const traced = traceLogo(img);
        if (traced) {
          cachedLogo = traced;
          setupMesh(traced);
        }
      };
    }

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      if (logoGroupRef.current) {
        const currentY = logoGroupRef.current.rotation.y;
        const currentX = logoGroupRef.current.rotation.x;

        const deltaY = Math.abs(currentY - lastRotationYRef.current);
        const deltaX = Math.abs(currentX - lastRotationXRef.current);

        lastRotationYRef.current = currentY;
        lastRotationXRef.current = currentX;

        // Apply rotation from velocity if not actively dragging
        if (!isPointerDownRef.current) {
          logoGroupRef.current.rotation.y += angularVelocityRef.current.y;
          logoGroupRef.current.rotation.x += angularVelocityRef.current.x;

          // Gentle floating motion
          logoGroupRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.08;

          // Inertia damping back to steady auto-rotation
          angularVelocityRef.current.y = THREE.MathUtils.lerp(angularVelocityRef.current.y, 0.007, 0.03);
          angularVelocityRef.current.x = THREE.MathUtils.lerp(angularVelocityRef.current.x, 0, 0.03);
        }

        // Track user-driven rotation (active dragging OR fast user swipe/flick momentum)
        const isUserSpinning =
          isPointerDownRef.current ||
          Math.abs(angularVelocityRef.current.y) > 0.015 ||
          Math.abs(angularVelocityRef.current.x) > 0.015;

        if (!isModalOpenRef.current && !hasTriggeredRef.current && isUserSpinning) {
          // Filter out initial frame setup jump
          if (deltaY < 1.0 && deltaX < 1.0) {
            accumulatedRotationRef.current += deltaY + deltaX;
          }

          const REQUIRED_RADIANS = Math.PI * 8; // 4 full 360° revolutions (4th spin)
          if (accumulatedRotationRef.current >= REQUIRED_RADIANS) {
            hasTriggeredRef.current = true;
            sounds.playModalOpenSound();
            onLogoClickRef.current();
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Dispose all WebGL / Three.js resources
      logoGroup.clear();
      if (logoGeometry) logoGeometry.dispose();
      if (logoMaterial) logoMaterial.dispose();
      environment.dispose();
      pmremGenerator.dispose();

      renderer.dispose();
      scene.clear();
    };
  }, []);

  // Pointer Event Handlers for 3D Trackball Rotation & Click Detection
  const handlePointerDown = (e: React.PointerEvent) => {
    if (isModalOpen) return;
    isPointerDownRef.current = true;
    sounds.playGrabSound();

    pointerStartPosRef.current = { x: e.clientX, y: e.clientY };
    previousPointerPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPointerDownRef.current || !logoGroupRef.current || isModalOpen) return;

    const deltaX = e.clientX - previousPointerPosRef.current.x;
    const deltaY = e.clientY - previousPointerPosRef.current.y;

    const rotationSpeed = 0.008;
    logoGroupRef.current.rotation.y += deltaX * rotationSpeed;
    logoGroupRef.current.rotation.x += deltaY * rotationSpeed;

    // Track velocity for inertia
    angularVelocityRef.current = {
      x: deltaY * rotationSpeed * 0.5,
      y: deltaX * rotationSpeed * 0.5,
    };

    previousPointerPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    sounds.playReleaseSound();
  };

  return (
    <div
      className="relative w-full h-full flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        isPointerDownRef.current = false;
      }}
    >
      {/* ThreeJS WebGL Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full z-10" />
    </div>
  );
};

