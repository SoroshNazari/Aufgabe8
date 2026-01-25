import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { OpenAPI } from '../api';

export function RequireAuth() {
    const location = useLocation();
    const token = localStorage.getItem('auth_token'); // We'll store the Basic Auth header here

    // Restore header if it's missing (e.g. on page reload)
    useEffect(() => {
        if (token && !OpenAPI.HEADERS) {
            OpenAPI.HEADERS = { 'Authorization': token };
        }
    }, [token]);

    if (!token) {
        // Redirect them to the /login page, but save the current location they were
        // trying to go to when they were redirected.
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <Outlet />;
}
