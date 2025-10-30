import { Layout, Button } from "@stellar/design-system";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Leaf, ToggleLeft, ToggleRight, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AccountManager from "./components/AccountManager";
import { UserProvider } from "./components/co2/UserContext";
import { CO2UserSystem } from "./components/co2/CO2UserSystem";

// Componente de Header moderno
const ModernHeader = ({ onToggleView, onToggleUsers }: { onToggleView: () => void; onToggleUsers: () => void }) => (
  <div 
    className="w-full px-6 py-4 flex items-center justify-between relative z-10"
    style={{
      background: 'rgba(34, 197, 94, 0.1)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(34, 197, 94, 0.2)',
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)'
    }}
  >
    {/* Logo */}
    <div className="flex items-center gap-3">
      <div className="p-2 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl">
        <Leaf className="w-6 h-6 text-white" />
      </div>
      <div>
        <h2 className="text-white font-bold">CO₂ Token</h2>
        <p className="text-green-200/60 text-sm">Platform</p>
      </div>
    </div>

    {/* Toggle Buttons */}
    <div className="flex gap-2">
      <Button
        onClick={onToggleUsers}
        variant="tertiary"
        size="sm"
        className="text-green-300 hover:text-white flex items-center gap-2"
      >
        <Users className="w-4 h-4" />
        Sistema Usuarios
      </Button>
      <Button
        onClick={onToggleView}
        variant="tertiary"
        size="sm"
        className="text-green-300 hover:text-white flex items-center gap-2"
      >
        <ToggleLeft className="w-4 h-4" />
        Vista Clásica
      </Button>
    </div>
  </div>
);

// Componente de Layout moderno
const ModernLayout = ({ children, onToggleView, onToggleUsers }: { children: React.ReactNode; onToggleView: () => void; onToggleUsers: () => void }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900">
    {/* Animated background grid */}
    <div className="absolute inset-0 bg-grid-pattern opacity-30" />
    
    <ModernHeader onToggleView={onToggleView} onToggleUsers={onToggleUsers} />
    
    <main className="relative z-10 p-6">
      {children}
    </main>
    
    {/* Modern Footer */}
    <footer className="relative z-10 text-center py-6 text-green-200/60">
      <span>
        © {new Date().getFullYear()} CO₂ Token Platform. Licensed under the{" "}
        <a
          href="http://www.apache.org/licenses/LICENSE-2.0"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-400 hover:text-green-300"
        >
          Apache License, Version 2.0
        </a>
        .
      </span>
    </footer>
  </div>
);

type ViewMode = 'classic' | 'modern' | 'users';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('users');

  return (
    <UserProvider>
      <AnimatePresence mode="wait">
        {viewMode === 'users' ? (
          <motion.div
            key="users"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <CO2UserSystem onBackToClassic={() => setViewMode('classic')} />
          </motion.div>
        ) : viewMode === 'modern' ? (
          <motion.div
            key="modern"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <ModernLayout onToggleView={() => setViewMode('classic')} onToggleUsers={() => setViewMode('users')}>
              <div className="max-w-7xl mx-auto">
                {/* Welcome Section */}
                <div className="text-center mb-8">
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold text-white mb-4"
                  >
                    Plataforma de Créditos CO₂
                  </motion.h1>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-green-200/70 text-lg"
                  >
                    Gestiona y comercializa tus créditos de carbono tokenizados en Stellar
                  </motion.p>
                </div>

                {/* Contenedor con la funcionalidad ORIGINAL - Solo cambio visual */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-green rounded-2xl p-8 mb-8 min-h-[400px]"
                >
                  {/* Aquí se renderiza toda la funcionalidad original */}
                  <Outlet />
                </motion.div>
              </div>
              {/* AccountManager mantiene toda su funcionalidad */}
              <AccountManager />
            </ModernLayout>
          </motion.div>
        ) : (
          <motion.div
            key="classic"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Layout.Header
              projectId="CO₂ Utez"
              projectTitle="CO₂ Utez Platform"
              contentRight={
                <div className="flex gap-2">
                  <Button
                    onClick={() => setViewMode('users')}
                    variant="tertiary"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <Users className="w-4 h-4" />
                    Sistema Usuarios
                  </Button>
                  <Button
                    onClick={() => setViewMode('modern')}
                    variant="tertiary"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <ToggleRight className="w-4 h-4" />
                    Vista Moderna
                  </Button>
                </div>
              }
            />
            <Outlet />
            <AccountManager />
            <Layout.Footer>
              <span>
                © {new Date().getFullYear()} CO₂ Utez Platform. Licensed under the{" "}
                <a
                  href="http://www.apache.org/licenses/LICENSE-2.0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apache License, Version 2.0
                </a>
                .
              </span>
            </Layout.Footer>
          </motion.div>
        )}
      </AnimatePresence>
    </UserProvider>
  );
};

export default App;
