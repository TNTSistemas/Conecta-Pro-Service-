import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    this['state'] = {
      hasError: false,
      error: null,
    };
  }

  public static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: any) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this['state'].hasError) {
      let errorMessage = 'Ocorreu um erro inesperado.';
      
      try {
        if (this['state'].error?.message) {
          const parsedError = JSON.parse(this['state'].error.message);
          if (parsedError.error) {
            errorMessage = `Erro no Firestore: ${parsedError.error} (${parsedError.operationType} em ${parsedError.path})`;
          }
        }
      } catch (e) {
        // Not a JSON error message
        errorMessage = this['state'].error?.message || errorMessage;
      }

      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4 text-center">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-500 shadow-inner">
            <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="mb-2 text-2xl font-black text-gray-900">Ops! Algo deu errado.</h1>
          <p className="mb-8 max-w-md text-gray-500">
            {errorMessage}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-amber-500 px-8 py-3 font-bold text-white shadow-lg shadow-amber-500/30 transition-all hover:bg-amber-600 hover:shadow-xl active:scale-95"
          >
            Recarregar Aplicativo
          </button>
        </div>
      );
    }

    return this['props'].children;
  }
}

export default ErrorBoundary;
