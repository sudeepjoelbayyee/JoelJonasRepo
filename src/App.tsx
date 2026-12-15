import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { VisualPortfolio } from '@/pages/VisualPortfolio';
import { CapabilitiesPage } from '@/pages/CapabilitiesPage';
import { WorkPage } from '@/pages/WorkPage';
import { JgiCaseStudyPage } from '@/pages/JgiCaseStudyPage';
import { AboutPage } from '@/pages/AboutPage';
import { HowWeWorkPage } from '@/pages/HowWeWorkPage';
import { ContactPage } from '@/pages/ContactPage';

function App() {
  return (
    <BrowserRouter>
      <Routes><Route path="/" element={<VisualPortfolio />} /><Route path="*" element={<Layout>
        <Routes>
          
          <Route path="/capabilities" element={<CapabilitiesPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/jgi" element={<JgiCaseStudyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-we-work" element={<HowWeWorkPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>} /></Routes>
    </BrowserRouter>
  );
}

export default App;
