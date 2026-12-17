import { Route, Routes } from 'react-router-dom';
import { ApiStatus } from './components/ApiStatus';
import { AppShell } from './components/AppShell';

function Home() {
  return (
    <section className="card" aria-labelledby="home-title">
      <h2 id="home-title">Platform ready</h2>
      <p>Screens are added per module by /build-task, from the prototypes in docs/06-design/modules/.</p>
      <ApiStatus />
    </section>
  );
}

export function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </AppShell>
  );
}
