import { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types/hotel';
import { mockUser } from '@/data/mockHotelData';

interface AuthContextType {
    user: User | null;
    setUser: (user: User | null) => void;
    switchRole: (role: UserRole) => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(mockUser);

    const switchRole = (role: UserRole) => {
        if (user) {
            setUser({ ...user, role });
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            setUser,
            switchRole,
            isAuthenticated: !!user
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
