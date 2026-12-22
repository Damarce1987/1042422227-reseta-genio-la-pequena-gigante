import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
  isFirestorePermission: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      message: '',
      isFirestorePermission: false
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let parsedMessage = error.message || 'Error inesperado en la aplicación.';
    let isFirestorePermission = false;

    try {
      const parsed = JSON.parse(error.message) as {
        error?: string;
        operationType?: string;
        path?: string | null;
      };
      if (parsed && typeof parsed.operationType === 'string') {
        isFirestorePermission = true;
        parsedMessage = `Operación Firestore (${parsed.operationType}) en ${parsed.path ?? 'ruta protegida'}: ${parsed.error ?? 'Acceso denegado por reglas Zero-Trust.'}`;
      }
    } catch {
      // Standard React runtime error
    }

    return {
      hasError: true,
      message: parsedMessage,
      isFirestorePermission
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Reynax ErrorBoundary:', error, info.componentStack);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, message: '', isFirestorePermission: false });
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-lg w-full rounded-2xl bg-slate-900 border border-rose-700/60 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-950/70 border border-rose-700/60 text-rose-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                {this.state.isFirestorePermission
                  ? 'Bloqueo de Seguridad en Cloud Firestore'
                  : 'Interrupción Controlada en Reynax OS'}
              </h2>
              <p className="text-xs text-slate-400">
                El entorno Zero-Trust detuvo la operación para preservar la integridad de los datos.
              </p>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-rose-200 break-words">
            {this.state.message}
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={this.handleReset}
              className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reintentar</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
