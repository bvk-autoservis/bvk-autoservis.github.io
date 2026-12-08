import React from 'react';

interface ConnectionStatusBannerProps {
  message: string;
  onRetry: () => void;
}

// Аккуратная плашка статуса связи: показываем сохранённые данные и кнопку «Обновить»
const ConnectionStatusBanner: React.FC<ConnectionStatusBannerProps> = ({ message, onRetry }) => (
  <div className="flex items-center justify-between gap-2 rounded border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
    <span className="min-w-0 leading-snug">{message}</span>
    <button
      type="button"
      onClick={onRetry}
      className="shrink-0 rounded bg-amber-500 px-2 py-1 font-medium text-white hover:bg-amber-600 transition"
    >
      Обновить
    </button>
  </div>
);

export default ConnectionStatusBanner;
