import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  Leaf, 
  TrendingUp, 
  Wallet,
  ArrowRight,
  AlertCircle,
  Clock,
  CheckCircle
} from 'lucide-react';
import { useUser } from './UserContext';
import AccountManager from '../AccountManager';

export function CO2CompradorDashboard() {
  const { user } = useUser();

  if (!user) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const recentPurchases = [
    {
      id: '1',
      seller: 'Carlos Mendoza',
      amount: 2.5,
      price: 150,
      date: '2024-01-15',
      status: 'completed',
      txHash: '0x1234...5678'
    },
    {
      id: '2',
      seller: 'Green Energy Corp',
      amount: 5.0,
      price: 300,
      date: '2024-01-10',
      status: 'pending',
      txHash: '0x9876...1234'
    }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Dashboard Comprador</h1>
        </div>
        <p className="text-green-200/70">
          Bienvenido, <span className="font-semibold text-green-300">{user.name}</span>
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <motion.div
          variants={itemVariants}
          className="glass-card p-6 rounded-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <Leaf className="w-5 h-5 text-green-400" />
            </div>
            <h3 className="font-semibold text-white text-sm">CO₂ Disponible</h3>
          </div>
          <p className="text-2xl font-bold text-green-400">
            {user.co2Balance.toFixed(1)} <span className="text-sm text-green-300">t CO₂</span>
          </p>
          <p className="text-xs text-green-200/60 mt-1">Créditos en tu wallet</p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="glass-card p-6 rounded-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Wallet className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="font-semibold text-white text-sm">Balance USDC</h3>
          </div>
          <p className="text-2xl font-bold text-blue-400">
            ${user.usdcBalance.toLocaleString()}
          </p>
          <p className="text-xs text-blue-200/60 mt-1">Disponible para compras</p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="glass-card p-6 rounded-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="font-semibold text-white text-sm">Total Comprado</h3>
          </div>
          <p className="text-2xl font-bold text-purple-400">
            {user.transactions.reduce((acc: number, t: any) => (t.type === 'purchase' || t.type === 'buy') ? acc + t.amount : acc, 0).toFixed(1)}
            <span className="text-sm text-purple-300"> t CO₂</span>
          </p>
          <p className="text-xs text-purple-200/60 mt-1">Este mes</p>
        </motion.div>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <motion.div
          variants={itemVariants}
          className="glass-card p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Comprar CO₂</h3>
              <p className="text-green-200/70 text-sm">
                Compra créditos de carbono de distribuidores verificados
              </p>
            </div>
            <div className="p-3 bg-green-500/20 rounded-xl">
              <ShoppingCart className="w-6 h-6 text-green-400" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-green-400 font-medium">
            <span>Ver mercado</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="glass-card p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Usar Créditos</h3>
              <p className="text-green-200/70 text-sm">
                Utiliza tus créditos con el propietario de la moneda
              </p>
            </div>
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Wallet className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-blue-400 font-medium">
            <span>Gestionar créditos</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </motion.div>
      </div>

      {/* Recent Purchases */}
      <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Compras Recientes</h3>
          <button className="text-green-400 hover:text-green-300 text-sm font-medium">
            Ver todas
          </button>
        </div>

        <div className="space-y-4">
          {recentPurchases.map((purchase) => (
            <div
              key={purchase.id}
              className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <Leaf className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <p className="text-white font-medium">{purchase.amount} t CO₂</p>
                  <p className="text-green-200/70 text-sm">De: {purchase.seller}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-white font-semibold">${purchase.price}</p>
                <div className="flex items-center gap-1 text-xs">
                  {purchase.status === 'completed' ? (
                    <>
                      <CheckCircle className="w-3 h-3 text-green-400" />
                      <span className="text-green-400">Completado</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-3 h-3 text-yellow-400" />
                      <span className="text-yellow-400">Pendiente</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Gráficas y estadísticas */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* Emissions chart */}
        <motion.div
          variants={itemVariants}
          className="h-full"
        >
          <div 
            className="glass-card p-6 rounded-2xl h-full flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Historial de Compras CO₂</h3>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            
            {/* Chart placeholder */}
            <div className="flex-1 bg-gradient-to-b from-green-500/10 to-emerald-500/5 rounded-xl border border-green-500/20 flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-green-400 mx-auto mb-2" />
                <p className="text-green-200">Gráfico de Compras CO₂</p>
                <p className="text-green-200/60 text-sm">Tendencia de compras mensuales</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Portfolio distribution */}
        <motion.div
          variants={itemVariants}
        >
          <div className="glass-card p-6 rounded-2xl h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Distribución del Portafolio</h3>
              <Leaf className="w-5 h-5 text-green-400" />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/20 rounded-lg">
                    <Leaf className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">CO₂ Tokens</p>
                    <p className="text-green-200/70 text-sm">Créditos de carbono</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">{user.co2Balance.toFixed(1)} t</p>
                  <p className="text-green-200/70 text-sm">65%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Wallet className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">USDC Balance</p>
                    <p className="text-blue-200/70 text-sm">Liquidez disponible</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">${user.usdcBalance.toLocaleString()}</p>
                  <p className="text-blue-200/70 text-sm">35%</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Total Invertido</p>
                    <p className="text-purple-200/70 text-sm">Valor total</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">
                    ${ (user.transactions.reduce((acc: number, t: any) => (t.type === 'purchase' || t.type === 'buy') ? acc + t.price : acc, 0)).toLocaleString()}
                  </p>
                  <p className="text-purple-200/70 text-sm">+12%</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Funcionalidad Original del Proyecto */}
      <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <Wallet className="w-5 h-5 text-green-400" />
          </div>
          <h3 className="text-lg font-semibold text-white">Gestión de Cuenta Stellar</h3>
        </div>
        
        {/* AccountManager original - Funcionalidad completa preservada */}
        <div className="bg-white/5 rounded-xl p-4">
          <AccountManager />
        </div>
      </motion.div>

      {/* Information Banner */}
      <motion.div variants={itemVariants} className="glass-card p-4 rounded-xl border-l-4 border-blue-400">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5" />
          <div>
            <h4 className="text-blue-200 font-medium mb-1">Vista de Comprador</h4>
            <p className="text-blue-200/80 text-sm">
              Puedes comprar canacoins a un distribuidor. Puedes usarlos con el propietario de la moneda.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}