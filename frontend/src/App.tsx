import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Entities from './pages/Entities';
import Matters from './pages/Matters';
import Precedents from './pages/Precedents';
import Search from './pages/Search';

export default function App() {
  return (
    <BrowserRouter basename="/awr-legal">
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/entities" element={<Entities />} />
          <Route path="/matters" element={<Matters />} />
          <Route path="/precedents" element={<Precedents />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}