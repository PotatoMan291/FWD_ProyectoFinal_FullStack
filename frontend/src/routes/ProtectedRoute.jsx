import {
    Navigate,
    Outlet
} from 'react-router-dom';

import {
    LoaderCircle
} from 'lucide-react';

import useAuth from '../hooks/useAuth';

export default function ProtectedRoute({
    roles,
    permission
}) {

    const {
        user,
        loading,
        hasPermission
    } = useAuth();

    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center gap-3">

                <LoaderCircle
                    className="animate-spin text-turquesa"
                />

                Verificando sesión...

            </div>

        );

    }

    if (!user) {

        return <Navigate to="/login" replace />;

    }

    if (
        roles &&
        !roles.includes(user.rol)
    ) {

        return <Navigate to="/dashboard" replace />;

    }

    if (
        permission &&
        !hasPermission(permission)
    ) {

        return <Navigate to="/dashboard" replace />;

    }

    return <Outlet />;

}