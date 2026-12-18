import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ContactUsPage } from './pages/ContactUsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SearchPage } from './pages/SearchPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { LoginPage } from './pages/LoginPage';

const routeTitles = {
  '/': 'Home | Iconic wellness Centre',
  '/contactus': 'Contact Us | Iconic wellness Centre',
  '/privacy': 'Privacy Policy | Iconic wellness Centre',
  '/website/search': 'Search | Iconic wellness Centre',
  '/contactus-thank-you': 'Thanks | Iconic wellness Centre',
  '/web/login': 'Login | Iconic wellness Centre',
};

function AppShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = routeTitles[pathname] || 'Home | Iconic wellness Centre';
  }, [pathname]);

  return (
    <div id="wrapwrap" className={pathname === '/' ? 'homepage' : ''}>
      <a
        className="o_skip_to_content btn btn-primary rounded-0"
        href="#wrap"
      >
        Skip to Content
      </a>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contactus" element={<ContactUsPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/website/search" element={<SearchPage />} />
          <Route path="/contactus-thank-you" element={<ThankYouPage />} />
          <Route path="/web/login" element={<LoginPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
