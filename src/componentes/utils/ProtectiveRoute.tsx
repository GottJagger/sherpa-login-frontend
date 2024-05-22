import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

function ProtectiveRoute({
    canActivate,
    redirectPath = '/'
}: any) {

    if (!canActivate) {
        return <Navigate to={redirectPath} replace />
    }
    return <Outlet />
}

export default ProtectiveRoute;