import { useState, useCallback, createContext, useContext } from 'react';

interface ToastCtx {
  show: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

const Ctx = createContext<ToastCtx>({ show: () => {} });

export function useToast() { return useContext(Ctx); }

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Array<{ id: number; msg: string; type: string }>>([]);

  const show = useCallback((msg: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 2500);
  }, []);

  return (
    <Ctx.Provider value={{ show }}>
      {children}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex flex-col gap-2 z-50 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-2 rounded-xl text-sm font-medium shadow-lg fade-enter
              ${t.type === 'error' ? 'bg-red-600 text-white' : t.type === 'info' ? 'bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-900' : 'bg-green-600 text-white'}`}
          >
            {t.msg}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
