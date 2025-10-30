import { useState } from 'react';
import { Leaf, Wallet, User, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useUser, MOCK_USERS } from './UserContext';

export function CO2LoginScreen() {
  const { login } = useUser();
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const handleLogin = () => {
    if (selectedUser) {
      login(selectedUser);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 relative overflow-hidden flex items-center justify-center">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-green-500/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: '6px',
              height: '6px',
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Login card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-lg mx-4"
      >
        <div 
          className="rounded-3xl shadow-2xl p-8 md:p-10"
          style={{
            background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(16, 185, 129, 0.15) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.3)'
          }}
        >
          {/* Logo */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center mb-8"
          >
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <Leaf className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">CO₂ Token</h1>
            <p className="text-green-200/70 text-lg">Plataforma de Créditos de Carbono</p>
          </motion.div>

          {/* User Selection */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="space-y-4 mb-8"
          >
            <h3 className="text-white text-lg font-semibold text-center mb-6">
              Selecciona tu tipo de usuario
            </h3>
            
            {MOCK_USERS.map((user) => (
              <motion.button
                key={user.id}
                onClick={() => setSelectedUser(user.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedUser === user.id
                    ? 'border-green-400 bg-green-500/20'
                    : 'border-green-500/30 bg-green-500/10 hover:bg-green-500/15'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="absolute -bottom-1 -right-1 p-1 bg-green-500 rounded-full">
                      {user.role === 'comprador' ? (
                        <User className="w-3 h-3 text-white" />
                      ) : (
                        <Building2 className="w-3 h-3 text-white" />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex-1 text-left">
                    <p className="text-white font-semibold">{user.name}</p>
                    <p className="text-green-200/70 text-sm capitalize">
                      {user.role === 'comprador' ? 'Comprador de CO₂' : 'Distribuidor de CO₂'}
                    </p>
                    <div className="flex gap-4 mt-1 text-xs text-green-300">
                      <span>{user.co2Balance.toFixed(1)} t CO₂</span>
                      <span>${user.usdcBalance.toLocaleString()} USDC</span>
                    </div>
                  </div>

                  {selectedUser === user.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                    >
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </motion.div>
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Description based on user role */}
          {selectedUser && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="mb-8"
            >
              <div className="bg-blue-500/10 border border-blue-400/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Leaf className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    {MOCK_USERS.find(u => u.id === selectedUser)?.role === 'comprador' ? (
                      <div>
                        <p className="text-blue-200 font-medium text-sm mb-1">Vista de Comprador</p>
                        <p className="text-blue-200/80 text-xs">
                          Puede comprar canacoins a un distribuidor. Puede usarlos con el propietario de la moneda.
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-blue-200 font-medium text-sm mb-1">Vista de Distribuidor</p>
                        <p className="text-blue-200/80 text-xs">
                          Puede crear canacoins y ver las transacciones del distribuidor.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Connect button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <button 
              onClick={handleLogin}
              disabled={!selectedUser}
              className={`w-full py-4 px-6 text-lg font-semibold rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                selectedUser
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white transform hover:scale-105 cursor-pointer'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Wallet className="w-5 h-5" />
              {selectedUser ? 'Iniciar Sesión' : 'Selecciona un usuario'}
            </button>
          </motion.div>

          {/* Footer */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="text-center mt-6"
          >
            <p className="text-green-200/50 text-xs">
              Demo • Usuarios predefinidos • Powered by Stellar Network
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}