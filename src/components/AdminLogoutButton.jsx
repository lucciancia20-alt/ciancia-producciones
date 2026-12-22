import React, { useState, useRef, useEffect, useCallback } from 'react';
import { LogOut, AlertTriangle } from 'lucide-react';

const CONFIRM_TIMEOUT_MS = 3000;

export default function AdminLogoutButton({
  onConfirmLogout,
  hideLabelOnMobile = false,
  className = '',
}) {
  const [confirming, setConfirming] = useState(false);
  const timerRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  useEffect(() => {
    if (!confirming) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        clearTimer();
        setConfirming(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirming, clearTimer]);

  const handleRequestLogout = () => {
    clearTimer();
    setConfirming(true);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setConfirming(false);
    }, CONFIRM_TIMEOUT_MS);
  };

  const handleCancel = () => {
    clearTimer();
    setConfirming(false);
  };

  const handleConfirm = async () => {
    clearTimer();
    setConfirming(false);
    if (onConfirmLogout) {
      await onConfirmLogout();
    }
  };

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={handleRequestLogout}
        aria-expanded={confirming}
        aria-haspopup="dialog"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
          confirming
            ? 'border-[#EF233C] text-[#FF2E2E] bg-[#EF233C]/10'
            : 'border-transparent text-gray-400 hover:border-[#EF233C] hover:text-[#FF2E2E] hover:bg-[#EF233C]/10'
        }`}
        title="Cerrar sesión"
      >
        <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
        <span className={hideLabelOnMobile ? 'hidden sm:inline' : ''}>Salir</span>
      </button>

      {confirming && (
        <div
          role="alertdialog"
          aria-label="Confirmar cierre de sesión"
          className="absolute right-0 top-full mt-2 z-50 w-max max-w-[calc(100vw-2rem)] rounded-xl bg-dark-800 border border-dark-500 shadow-2xl px-3.5 py-2.5"
        >
          <div className="flex flex-wrap items-center justify-end gap-2">
            <div className="inline-flex items-center gap-1.5 mr-1">
              <AlertTriangle className="w-4 h-4 text-[#FACC15] flex-shrink-0" />
              <span className="text-xs font-semibold text-white whitespace-nowrap">
                ¿Cerrar sesión?
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleConfirm}
                className="px-3 py-1.5 rounded-lg bg-transparent border border-[#EF233C] text-[#FF2E2E] font-semibold text-xs uppercase tracking-wide hover:bg-[#EF233C]/10 hover:border-[#FF3B30] hover:text-[#FF3B30] transition-colors whitespace-nowrap"
              >
                CONFIRMAR SALIDA
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-2.5 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-dark-700 text-xs font-medium uppercase transition-colors whitespace-nowrap"
              >
                CANCELAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
