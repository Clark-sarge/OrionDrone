import { useEffect } from 'react';
import { Switch, Route, Router as WouterRouter, useLocation } from 'wouter';
import { queryClient } from './lib/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import Navigation from '@/components/Navigation';
import HomePage from '@/components/HomePage';
import Footer from '@/components/Footer';
import MobileContactBar from '@/components/MobileContactBar';
import ServiceDetailPage from '@/components/ServiceDetailPage';
import NotFound from '@/pages/not-found';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import LicensingInfo from '@/pages/LicensingInfo';
import { servicePages } from '@/data/servicePages';

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

function ScrollManager() {
  const [location] = useLocation();

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location]);

  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      {servicePages.map((page) => (
        <Route key={page.slug} path={`/${page.slug}`}>
          <ServiceDetailPage page={page} />
        </Route>
      ))}
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/licensing-info" component={LicensingInfo} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={basePath}>
          <ScrollManager />
          <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
            <div className="h-20 md:hidden" aria-hidden="true" />
          </div>
          <MobileContactBar />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;