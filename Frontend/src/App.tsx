import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navigation from './components/layout/Navigation';
import BackButton from './components/common/BackButton';
import Discover from './pages/Discover';
import Landing from './pages/Landing';
import Create from './pages/Create';
import Profile from './pages/Profile';
import Collections from './pages/Collections';
import Training from './pages/Training';
import Techniques from './pages/Techniques';
import MyBar from './pages/MyBar';
import SmartSuggestions from './pages/SmartSuggestions';
import Developer from './pages/Developer';
import Login from './pages/Login';
import Admin from './pages/Admin';
import SharedCocktail from './pages/SharedCocktail';
import { AnimatePresence } from 'framer-motion';

import { AuthProvider, useAuth } from './context/AuthContext';

function AppContent() {
  const { user, login, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-color)]">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-2 border-[var(--accent-color)] border-t-transparent rounded-full animate-spin mx-auto opacity-20" />
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-30">Authenticating</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen transition-colors duration-500">
      <AnimatePresence mode="wait">
        {!user ? (
          <Routes key="login">
            <Route path="/share/:id" element={
              <>
                <BackButton />
                <SharedCocktail />
              </>
            } />
            <Route path="*" element={<Login onLogin={login} />} />
          </Routes>
        ) : (
          <div key="app" className="pb-20">
            <Navigation />
            <Routes>
              <Route path="/share/:id" element={
                <>
                  <BackButton />
                  <SharedCocktail />
                </>
              } />
              <Route path="/discover" element={<Discover />} />
              <Route path="/create" element={<Create />} />
              <Route path="/training" element={<Training />} />
              <Route path="/techniques" element={<Techniques />} />
              <Route path="/bar" element={<MyBar />} />
              <Route path="/logic" element={<SmartSuggestions />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/profile" element={<Profile user={user} onLogout={logout} />} />
              <Route path="/dev" element={<Developer />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/home" element={<Landing user={user} />} />
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <Router>
            <AppContent />
          </Router>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
