import { useSync } from '../services/SyncContext';
import { motion, AnimatePresence } from 'motion/react';

export default function SyncStatus() {
  const { isConnected, isSyncing, error, lastSync } = useSync();

  if (!isConnected && !error) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2">
      <AnimatePresence>
        {/* Notificação de Erro */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex items-center gap-3 rounded-2xl bg-red-500 p-4 text-white shadow-xl"
          >
            <span className="material-symbols-outlined">error</span>
            <div className="text-sm font-bold">
              <p>Erro de Conexão</p>
              <p className="text-xs opacity-80 font-normal">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Indicador de Sincronização */}
        <motion.div
          animate={isSyncing ? { scale: [1, 1.05, 1] } : {}}
          transition={isSyncing ? { repeat: Infinity, duration: 2 } : {}}
          className={`flex items-center gap-3 rounded-2xl p-3 shadow-lg backdrop-blur-md transition-colors ${
            isSyncing 
              ? 'bg-primary text-white' 
              : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400'
          }`}
        >
          <div className="relative">
            <span className={`material-symbols-outlined text-xl ${isSyncing ? 'animate-spin' : ''}`}>
              {isSyncing ? 'sync' : isConnected ? 'cloud_done' : 'cloud_off'}
            </span>
            {isConnected && !isSyncing && (
              <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500"></span>
              </span>
            )}
          </div>
          <div className="text-xs">
            <p className="font-bold">
              {isSyncing ? 'Sincronizando...' : isConnected ? 'Conectado' : 'Offline'}
            </p>
            {lastSync && !isSyncing && (
              <p className="opacity-60">
                Lido em {lastSync.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
