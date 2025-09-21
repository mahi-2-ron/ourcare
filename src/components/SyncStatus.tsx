import { useState, useEffect } from 'react';
import { Badge } from './ui/badge';
import { Wifi, WifiOff, RotateCw } from 'lucide-react';

interface SyncStatusProps {
  isOnline: boolean;
}

export function SyncStatus({ isOnline }: SyncStatusProps) {
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);

  // Simulate auto-sync when going online
  useEffect(() => {
    if (isOnline && !isSyncing) {
      setIsSyncing(true);
      setTimeout(() => {
        setIsSyncing(false);
        setLastSync(new Date());
      }, 2000);
    }
  }, [isOnline, isSyncing]);

  if (isSyncing) {
    return (
      <Badge className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg animate-pulse">
        <RotateCw className="h-3 w-3 animate-spin" />
        Syncing...
      </Badge>
    );
  }

  if (isOnline) {
    return (
      <Badge className="flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-lg">
        <Wifi className="h-3 w-3" />
        Online
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
      </Badge>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <Badge className="flex items-center gap-2 bg-gradient-to-r from-slate-400 to-slate-500 text-white shadow-lg">
        <WifiOff className="h-3 w-3" />
        Offline
        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
      </Badge>
      {lastSync && (
        <span className="text-xs text-pink-600 bg-pink-50 px-2 py-1 rounded-full">
          Last sync: {lastSync.toLocaleTimeString()}
        </span>
      )}
    </div>
  );
}