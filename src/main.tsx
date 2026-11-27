import { Component, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  error: Error | null;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="w-screen h-screen bg-[#1b1410] text-[#24170f] flex items-center justify-center p-6">
          <div className="max-w-md w-full pixel-box p-6 space-y-3 text-center">
            <h1 className="font-display text-sm text-[#8f4a07]">
              Terjadi Kendala Memuat Game
            </h1>
            <p className="text-xs text-[#4a3323] font-medium break-words">
              {this.state.error.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="pixel-btn-primary px-5 py-2.5 text-xs font-bold cursor-pointer"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root')!;

function renderBootFallback(message: string) {
  if (!rootEl || rootEl.childElementCount > 0) return;
  rootEl.innerHTML =
    '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#1b1410;font-family:sans-serif;">' +
    '<div style="max-width:420px;width:100%;background:#fbf2dc;color:#24170f;border:4px solid #2b1d14;padding:20px;text-align:center;">' +
    '<h1 style="font-size:16px;margin:0 0 8px 0;color:#8f4a07;">Terjadi Kendala Memuat Game</h1>' +
    `<p style="font-size:13px;margin:0;color:#4a3323;word-break:break-word;">${message.replace(/[<>&]/g, '')}</p>` +
    '</div></div>';
}

window.addEventListener('error', (event) => {
  renderBootFallback(event.message || 'Kesalahan memuat aplikasi.');
});

try {
  createRoot(rootEl).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>,
  );
} catch (err) {
  renderBootFallback(err instanceof Error ? err.message : String(err));
}
