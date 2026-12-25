import { Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Seo from './components/Seo';
import SiteFooter from './components/SiteFooter';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Resume from './pages/Resume';
import Colophon from './pages/Colophon';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <>
      <Seo />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:id" element={<ProjectDetail />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/colophon" element={<Colophon />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SiteFooter />
      <Analytics />
    </>
  );
}
