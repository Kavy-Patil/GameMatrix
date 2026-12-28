import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { auditService } from '../services/auditService';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAdmin: boolean;
  loading: boolean;
  isBackendConnected: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/** Checks the admin_users table. Signing in alone does not make someone an administrator. */
async function verifyAdminRole(userId: string | undefined): Promise<boolean> {
  if (!userId) return false;
  try {
    const { data, error } = await supabase
      .from('admin_users')
      .select('role')
      .eq('id', userId)
      .maybeSingle();

    if (error || !data) return false;
    return data.role === 'admin';
  } catch {
    return false;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isBackendConnected = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(isBackendConnected);

  useEffect(() => {
    if (!isBackendConnected) return;
    let active = true;

    const applySession = async (nextSession: Session | null) => {
      const hasAdminRole = await verifyAdminRole(nextSession?.user.id);
      if (!active) return;
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      setIsAdmin(hasAdminRole);
      setLoading(false);
    };

    // Also fires once at the start, with the saved session if there is one
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      // Calling Supabase inside this callback can lock up the client, so do it straight afterwards
      setTimeout(() => applySession(nextSession), 0);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [isBackendConnected]);

  const signIn = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    if (!isBackendConnected) {
      return {
        success: false,
        error: 'Supabase credentials are not yet configured in .env. Please configure VITE_SUPABASE_URL.',
      };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        return { success: false, error: error.message };
      }

      const hasAdminRole = await verifyAdminRole(data.user.id);
      if (!hasAdminRole) {
        await supabase.auth.signOut();
        return {
          success: false,
          error: 'Access Denied: Your account does not have administrator privileges in admin_users.',
        };
      }

      setIsAdmin(true);
      setUser(data.user);
      setSession(data.session);
      setLoading(false);
      await auditService.logAction({ action: 'ADMIN_LOGIN', entityType: 'session', entityId: data.user.id });
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Authentication error occurred.' };
    }
  };

  const signOut = async (): Promise<void> => {
    if (isBackendConnected) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSession(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isAdmin,
        loading,
        isBackendConnected,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
