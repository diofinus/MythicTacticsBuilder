import { Routes, Route } from 'react-router';
import { AppLayout } from '@/components/layout/AppLayout';
import { HomePage } from '@/pages/HomePage';
import { UnitsPage } from '@/pages/UnitsPage';
import { GodsPage } from '@/pages/GodsPage';
import { BuilderPage } from '@/pages/BuilderPage';
import { MetaPage } from '@/pages/MetaPage';
import { SharedBuildPage } from '@/pages/SharedBuildPage';

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="units" element={<UnitsPage />} />
        <Route path="gods" element={<GodsPage />} />
        <Route path="builder" element={<BuilderPage />} />
        <Route path="meta" element={<MetaPage />} />
        <Route path="build/:id" element={<SharedBuildPage />} />
      </Route>
    </Routes>
  );
}

export default App;
