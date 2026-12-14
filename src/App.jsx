import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { QuoteProvider } from './context/QuoteContext';
import { BookPage } from './pages/BookPage';
import { CommercialPage } from './pages/CommercialPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { QuotePage } from './pages/QuotePage';
import { ResultsPage } from './pages/ResultsPage';
import { ServicesPage } from './pages/ServicesPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <QuoteProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="commercial" element={<CommercialPage />} />
            <Route path="results" element={<ResultsPage />} />
            <Route path="quote" element={<QuotePage />} />
            <Route path="book" element={<BookPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QuoteProvider>
  );
}
