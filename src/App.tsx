import { useEffect, useState } from 'react';
import CustomerPortal from './components/CustomerPortal.tsx';
import AdminPortal from './components/AdminPortal.tsx';

function isAdminPath(): boolean {
  return window.location.pathname.startsWith('/admin');
}

export default function App() {
  const [adminView, setAdminView] = useState<boolean>(() => isAdminPath());

  useEffect(() => {
    const onPopState = () => {
      setAdminView(isAdminPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (toAdmin: boolean) => {
    const nextPath = toAdmin ? '/admin' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setAdminView(toAdmin);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (adminView) {
    return <AdminPortal onBackToCustomer={() => navigateTo(false)} />;
  }

  return <CustomerPortal onOpenAdmin={() => navigateTo(true)} />;
}
