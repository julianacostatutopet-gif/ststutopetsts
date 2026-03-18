import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { BlogService } from './blogService';

interface SyncContextType {
  isConnected: boolean;
  isSyncing: boolean;
  lastSync: Date | null;
  error: string | null;
  syncData: () => Promise<void>;
}

const SyncContext = createContext<SyncContextType | undefined>(undefined);

export const SyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 1. Verificar conexão ao iniciar o sistema
  const checkConnection = useCallback(async () => {
    try {
      const { data, error: connError } = await supabase.from('posts').select('id').limit(1);
      if (connError) throw connError;
      setIsConnected(true);
      setError(null);
    } catch (err: any) {
      setIsConnected(false);
      setError('Erro de conexão com o Supabase. Verifique suas credenciais.');
      console.error('Connection Check Failed:', err);
    }
  }, []);

  // 3. Sincronizar dados automaticamente
  const syncData = useCallback(async () => {
    if (isSyncing) return;
    
    setIsSyncing(true);
    // 4. Mostrar indicação de carregamento (isSyncing)
    try {
      await BlogService.getPosts(); // Simula refresh de dados
      setLastSync(new Date());
      setError(null);
    } catch (err: any) {
      // 2. Tratar erros e notificar
      setError('Falha na sincronização periódica.');
    } finally {
      setIsSyncing(false);
    }
  }, [isSyncing]);

  useEffect(() => {
    checkConnection();

    // Sincronização em tempo real (Supabase Realtime)
    const subscription = BlogService.subscribeToPosts(() => {
      setLastSync(new Date());
      // Aqui poderíamos disparar uma atualização de estado global se tivéssemos um store
    });

    // Sincronização em intervalos regulares (ex: a cada 5 minutos como fallback)
    const interval = setInterval(syncData, 5 * 60 * 1000);

    return () => {
      subscription.unsubscribe();
      clearInterval(interval);
    };
  }, [checkConnection, syncData]);

  return (
    <SyncContext.Provider value={{ isConnected, isSyncing, lastSync, error, syncData }}>
      {children}
    </SyncContext.Provider>
  );
};

export const useSync = () => {
  const context = useContext(SyncContext);
  if (!context) throw new Error('useSync deve ser usado dentro de um SyncProvider');
  return context;
};
