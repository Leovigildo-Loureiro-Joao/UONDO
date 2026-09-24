import { useEffect, useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { Navigate } from "react-router-dom";

export const CLIENT_ROLES = ['cliente'] as const
export const EMPRESA_ROLES = ['administrador', 'operador', 'tecnico', 'system'] as const
export const ALL_ROLES = [...CLIENT_ROLES, ...EMPRESA_ROLES] as string[]
// compat: mantém `roles` para imports antigos
export const roles = ALL_ROLES

function getHomeByPapel(papel?: string) {
  if (papel === 'cliente') return '/cliente'
  if (papel && (EMPRESA_ROLES as readonly string[]).includes(papel)) return '/uondo'
  return '/auth'
}

type ProtectedRouteProps = {
  children: React.ReactNode
  allowedRoles?: string[]
}

export const ProtectedRoute = ({ children, allowedRoles = ALL_ROLES }: ProtectedRouteProps) => {
  const { user, isAuthenticated, loading, logout,refresh } = useAuth();
  const [showTimeout, setShowTimeout] = useState(false);
  const [loggingOutUser, setLoggingOutUser] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (loading) {
        console.warn('⚠️ Loading de autenticação demorando mais de 8s');
        setShowTimeout(true);
      }
    }, 8000);

    return () => clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    const forceLogoutIfBasicUser = async () => {
      if (!isAuthenticated)
        await refresh();
      if (!isAuthenticated && user?.papel === 'system') {
        try {
          setLoggingOutUser(true);
          await logout();
        } catch (error) {
          console.error('Erro ao encerrar sessão do usuário system:', error);
        } finally {
          setLoggingOutUser(false);
        }
      }
    };

    forceLogoutIfBasicUser();
  }, [user, user?.papel, isAuthenticated, logout]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">
            {showTimeout ? 'Ainda estamos verificando...' : 'Verificando autenticação...'}
          </p>
          {showTimeout && (
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Recarregar página
            </button>
          )}
        </div>
      </div>
    );
  }

  if (loggingOutUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Encerrando sessão...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" replace />;
  }

  if (!allowedRoles.includes(user?.papel)) {
    console.warn(`⚠️ Acesso negado: Usuário com role "${user?.papel}" tentou acessar rota permitida apenas para: ${allowedRoles.join(', ')}`);
    return <Navigate to={getHomeByPapel(user?.papel)} replace />;
  }

  return children;
};