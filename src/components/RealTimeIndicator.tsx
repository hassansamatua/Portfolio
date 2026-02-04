'use client';

import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

export default function RealTimeIndicator() {
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setIsUpdating(true);
      setLastUpdate(new Date());
      
      setTimeout(() => {
        setIsUpdating(false);
      }, 1000);
    };

    window.addEventListener('portfolio-updated', handleUpdate);
    
    return () => {
      window.removeEventListener('portfolio-updated', handleUpdate);
    };
  }, []);

  if (!isUpdating && !lastUpdate) return null;

  return (
    <div className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 px-3 py-2 rounded-lg shadow-lg transition-all duration-300 ${
      isUpdating 
        ? 'bg-green-500 text-white' 
        : 'bg-gray-800 text-white opacity-75'
    }`}>
      <RefreshCw size={16} className={isUpdating ? 'animate-spin' : ''} />
      <span className="text-sm">
        {isUpdating ? 'Updating...' : 'Updated'}
      </span>
    </div>
  );
}
