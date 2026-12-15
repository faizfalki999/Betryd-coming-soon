import { Suspense, lazy, useCallback, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SignupForm } from './components/SignupForm';

// Three.js is heavy, so the form renders first and the logo follows
const ThreeLogoCanvas = lazy(() =>
  import('./components/ThreeLogoCanvas').then((m) => ({ default: m.ThreeLogoCanvas })),
);

const FlatLogo = () => <img className="flat-logo" src="/white-bgr-logo.png" alt="" />;

export function App() {
  const [spinSignal, setSpinSignal] = useState(0);
  const handleSignup = useCallback(() => setSpinSignal((n) => n + 1), []);

  return (
    <div className="page">
      <header>
        <span className="wordmark">Betryd Studio</span>
      </header>

      <main>
        <section className="stage" aria-label="Betryd logo">
          <ErrorBoundary fallback={<FlatLogo />}>
            <Suspense fallback={null}>
              <ThreeLogoCanvas spinSignal={spinSignal} />
            </Suspense>
          </ErrorBoundary>
        </section>

        <section className="signup">
          <h1>Betryd Studio. Coming soon!</h1>
          <p className="lead">Join the list for early access and exclusive rewards.</p>
          <SignupForm onSuccess={handleSignup} />
        </section>
      </main>

      <footer>
        <a href="https://www.instagram.com/betryd.studio/" target="_blank" rel="noreferrer">Instagram @betryd.studio</a>
        <a href="mailto:support@betryd.com">Email: support@betryd.com</a>
      </footer>
    </div>
  );
}

export default App;
