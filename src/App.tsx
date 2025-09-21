import React, { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { PatientForm } from './components/PatientForm';
import { VisitForm } from './components/VisitForm';
import { SyncStatus } from './components/SyncStatus';
import { LanguageSelector } from './components/LanguageSelector';
import { Toaster } from './components/ui/sonner';
import { BrandMarquee } from './components/BrandMarquee';
import { Logo } from './components/Logo';
import { PatientsList } from './components/PatientsList';
import { Button } from './components/ui/button';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'asha' | 'phc' | 'supervisor'>('asha');
  const [currentView, setCurrentView] = useState<'dashboard' | 'new-patient' | 'new-visit' | 'patients'>('dashboard');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [language, setLanguage] = useState('en');
  // Animated brand across Kannada, English, Hindi
  const brandNames = ['ನಮ್ಮ ಆರೈಕೆ', 'Our Care', 'हमारी देखभाल'] as const;

  // Simulate online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogin = (role: 'asha' | 'phc' | 'supervisor') => {
    setUserRole(role);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <LoginScreen onLogin={handleLogin} />
        <Toaster />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Animated background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,rgba(236,72,153,0.1)_0%,transparent_50%)]"></div>
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(219,39,119,0.1)_0%,transparent_50%)]"></div>
      </div>

      {/* Header with sync status and language selector */}
      <div className="sticky top-0 z-50 glass-card soft-shadow border-b border-pink-200/50">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3 min-w-[200px] max-w-[320px] flex-1">
            <Logo size={36} />
            <BrandMarquee labels={brandNames as unknown as string[]} speedSec={14} direction="left" gapPx={8} />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-px h-6 bg-pink-200/60" />
            <LanguageSelector language={language} onLanguageChange={setLanguage} />
            <SyncStatus isOnline={isOnline} />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 container px-4 py-6">
        {currentView === 'dashboard' && (
          <Dashboard 
            userRole={userRole} 
            onNavigate={setCurrentView}
            onLogout={handleLogout}
          />
        )}
        {currentView === 'new-patient' && (
          <PatientForm 
            onBack={() => setCurrentView('dashboard')}
            language={language}
          />
        )}
        {currentView === 'new-visit' && (
          <VisitForm 
            onBack={() => setCurrentView('dashboard')}
            language={language}
          />
        )}
        {currentView === 'patients' && (
          <PatientsList onBack={() => setCurrentView('dashboard')} />
        )}
      </div>

      <Toaster />

      {/* Footer Attribution */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-30">
        <div className="text-center bg-white/95 backdrop-blur-md px-6 py-3 rounded-xl border-2 border-pink-300 shadow-lg">
          <p className="text-sm text-pink-800 font-bold">
            Made with ❤️ by{' '}
            <a
              href="https://www.linkedin.com/in/mahesh-r-madiwalar-9a468b345?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-900 font-black hover:text-pink-700 transition-all duration-200 underline decoration-2 underline-pink-500 hover:decoration-pink-700 hover:scale-105 inline-block"
              title="Opens in new tab"
            >
              code_bloodie ↗
            </a>
          </p>
        </div>
      </div>
    </div>     
  );       
}         