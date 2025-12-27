
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { Language, Theme, User, AuthState, Translation } from './types';
import { TRANSLATIONS } from './constants';
import { StorageService } from './services/storageService';
import GeneratorPage from './components/GeneratorPage';
import HistoryPage from './components/HistoryPage';
import AuthPage from './components/AuthPage';

interface AppContextType {
  lang: Language;
  setLang: (l: Language) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  auth: AuthState;
  setAuth: (a: AuthState) => void;
  t: Translation;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('lang') as Language) || 'en');
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'light');
  const [auth, setAuth] = useState<AuthState>(() => {
    const saved = localStorage.getItem('auth');
    return saved ? JSON.parse(saved) : { user: null, isAuthenticated: false };
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('auth', JSON.stringify(auth));
  }, [auth]);

  const t = TRANSLATIONS[lang];

  return (
    <AppContext.Provider value={{ lang, setLang, theme, setTheme, auth, setAuth, t }}>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={auth.isAuthenticated ? <GeneratorPage /> : <Navigate to="/auth" />} />
            <Route path="/history" element={auth.isAuthenticated ? <HistoryPage /> : <Navigate to="/auth" />} />
            <Route path="/auth" element={!auth.isAuthenticated ? <AuthPage /> : <Navigate to="/" />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppContext.Provider>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang, theme, setTheme, auth, setAuth, t } = useApp();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuth({ user: null, isAuthenticated: false });
    setShowLogoutConfirm(false);
    navigate('/auth');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-blue-600 dark:text-blue-400">
            Abbas AI
          </Link>

          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium"
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <button 
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {theme === 'light' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              )}
            </button>

            {auth.isAuthenticated ? (
              <>
                <Link to="/history" className="text-sm font-medium hover:text-blue-500">{t.history}</Link>
                <button 
                  onClick={() => setShowLogoutConfirm(true)}
                  className="text-sm font-medium text-red-500 hover:text-red-600"
                >
                  {t.logout}
                </button>
              </>
            ) : (
              <Link to="/auth" className="text-sm font-medium text-blue-500">{t.login}</Link>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-lg font-bold mb-4">{t.logoutConfirm}</h3>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-medium"
              >
                {t.cancel}
              </button>
              <button 
                onClick={handleLogout}
                className="flex-1 py-2 rounded-xl bg-red-600 text-white font-medium"
              >
                {t.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="py-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 text-sm">
        &copy; {new Date().getFullYear()} Abbas AI. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
