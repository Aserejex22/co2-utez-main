// Tipos de usuario y datos
export interface User {
  id: string;
  name: string;
  role: 'comprador' | 'distribuidor' | 'administrador';
  avatar: string;
  wallet?: string;
  co2Balance: number;
  usdcBalance: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'transfer' | 'purchase';
  amount: number;
  price: number;
  date: string;
  from?: string;
  to?: string;
  status: 'completed' | 'pending' | 'failed';
}

// Usuarios predefinidos
export const MOCK_USERS: User[] = [
  {
    id: 'comprador-1',
    name: 'María González',
    role: 'comprador',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
    wallet: 'GA4GJZ3GP7U2RG4BMVG54TDCZEY7AOHTYCXWCO6C5XB44KUIPKNDRN7G',
    co2Balance: 45.8,
    usdcBalance: 2580.00,
    transactions: [
      {
        id: '1',
        type: 'buy',
        amount: 25.5,
        price: 25,
        date: '2025-10-28',
        from: 'Distribuidor Verde',
        status: 'completed'
      },
      {
        id: '2',
        type: 'buy',
        amount: 20.3,
        price: 24,
        date: '2025-10-25',
        from: 'EcoFarm Solutions',
        status: 'completed'
      }
    ]
  },
  {
    id: 'distribuidor-1',
    name: 'Carlos Mendoza',
    role: 'distribuidor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
    wallet: 'GBXYZ123EXAMPLE456DISTRIBUTOR789WALLET012345ABCDEF',
    co2Balance: 1250.7,
    usdcBalance: 15420.00,
    transactions: [
      {
        id: '1',
        type: 'sell',
        amount: 125.0,
        price: 25,
        date: '2025-10-28',
        to: 'María González',
        status: 'completed'
      },
      {
        id: '2',
        type: 'sell',
        amount: 89.5,
        price: 24,
        date: '2025-10-26',
        to: 'Industrial Corp',
        status: 'pending'
      }
    ]
  }
];

// Context para manejar el usuario actual
import { createContext, useContext, useState, ReactNode } from 'react';

interface UserContextType {
  currentUser: User | null;
  user: User | null; // Alias for convenience
  login: (userId: string) => void;
  logout: () => void;
  isLoggedIn: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = (userId: string) => {
    const user = MOCK_USERS.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const isLoggedIn = currentUser !== null;

  return (
    <UserContext.Provider value={{ currentUser, user: currentUser, login, logout, isLoggedIn }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};