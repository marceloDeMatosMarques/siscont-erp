import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User, Notification } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: User) => void;
}

interface UIState {
  sidebarCollapsed: boolean;
  theme: 'light' | 'dark';
  notifications: Notification[];
  isLoading: boolean;
  toggleSidebar: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  setLoading: (loading: boolean) => void;
}

interface AppStore extends AuthState, UIState {}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Auth State
      user: null,
      isAuthenticated: false,
      token: null,
      
      login: (user: User, token: string) => {
        set({
          user,
          isAuthenticated: true,
          token,
        });
        
        // Salvar token no localStorage
        localStorage.setItem('token', token);
      },
      
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          token: null,
        });
        
        // Remover token do localStorage
        localStorage.removeItem('token');
      },
      
      updateUser: (user: User) => {
        set({ user });
      },
      
      // UI State
      sidebarCollapsed: false,
      theme: 'light',
      notifications: [],
      isLoading: false,
      
      toggleSidebar: () => {
        set((state) => ({
          sidebarCollapsed: !state.sidebarCollapsed,
        }));
      },
      
      setTheme: (theme: 'light' | 'dark') => {
        set({ theme });
        
        // Aplicar tema ao documento
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      addNotification: (notification) => {
        const id = Math.random().toString(36).substr(2, 9);
        const newNotification: Notification = {
          ...notification,
          id,
        };
        
        set((state) => ({
          notifications: [...state.notifications, newNotification],
        }));
        
        // Auto-remover notificação após duração
        if (notification.duration !== 0) {
          setTimeout(() => {
            get().removeNotification(id);
          }, notification.duration || 5000);
        }
      },
      
      removeNotification: (id: string) => {
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        }));
      },
      
      clearNotifications: () => {
        set({ notifications: [] });
      },
      
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: 'siscont-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        token: state.token,
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
      }),
    }
  )
);

// Hooks personalizados para facilitar o uso
export const useAuth = () => {
  const { user, isAuthenticated, token, login, logout, updateUser } = useAppStore();
  
  return {
    user,
    isAuthenticated,
    token,
    login,
    logout,
    updateUser,
  };
};

export const useUI = () => {
  const {
    sidebarCollapsed,
    theme,
    notifications,
    isLoading,
    toggleSidebar,
    setTheme,
    addNotification,
    removeNotification,
    clearNotifications,
    setLoading,
  } = useAppStore();
  
  return {
    sidebarCollapsed,
    theme,
    notifications,
    isLoading,
    toggleSidebar,
    setTheme,
    addNotification,
    removeNotification,
    clearNotifications,
    setLoading,
  };
};

// Hook para verificar permissões
export const usePermissions = () => {
  const { user } = useAuth();
  
  const hasRole = (roles: string[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  };
  
  const isAdmin = () => hasRole(['ADMIN']);
  const isManager = () => hasRole(['ADMIN', 'MANAGER']);
  const isFinancial = () => hasRole(['ADMIN', 'MANAGER', 'FINANCIAL']);
  const isSales = () => hasRole(['ADMIN', 'MANAGER', 'SALES']);
  
  return {
    hasRole,
    isAdmin,
    isManager,
    isFinancial,
    isSales,
  };
}; 