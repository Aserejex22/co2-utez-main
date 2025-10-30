import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, ArrowLeft } from 'lucide-react';
import { useUser } from './UserContext';
import { CO2LoginScreen } from './CO2LoginScreen';
import { CO2CompradorDashboard } from './CO2CompradorDashboard';
import { CO2DistribuidorDashboard } from './CO2DistribuidorDashboard';

interface CO2UserSystemProps {
  onBackToClassic: () => void;
}

export function CO2UserSystem({ onBackToClassic }: CO2UserSystemProps) {
  const { user, logout, isLoggedIn } = useUser();

  if (!isLoggedIn || !user) {
    return <CO2LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-green-500/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: '4px',
              height: '4px',
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 p-6"
      >
        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBackToClassic}
                className="p-2 bg-gray-500/20 rounded-lg hover:bg-gray-500/30 transition-colors"
                title="Volver a vista clásica"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              
              <div className="flex items-center gap-3">
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  className="w-10 h-10 rounded-full border-2 border-green-400/50"
                />
                <div>
                  <h2 className="text-white font-semibold">{user.name}</h2>
                  <p className="text-green-200/70 text-sm capitalize">
                    {user.role === 'comprador' ? 'Comprador de CO₂' : 'Distribuidor de CO₂'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-white text-sm">
                  <span className="text-green-400 font-semibold">{user.co2Balance.toFixed(1)}</span> t CO₂
                </p>
                <p className="text-green-200/70 text-xs">
                  ${user.usdcBalance.toLocaleString()} USDC
                </p>
              </div>
              
              <button
                onClick={logout}
                className="p-2 bg-red-500/20 rounded-lg hover:bg-red-500/30 transition-colors text-red-400 hover:text-red-300"
                title="Cerrar sesión"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 px-6 pb-8"
      >
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {user.role === 'comprador' ? (
              <motion.div
                key="comprador"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <CO2CompradorDashboard />
              </motion.div>
            ) : (
              <motion.div
                key="distribuidor"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <CO2DistribuidorDashboard />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.main>
    </div>
  );
}