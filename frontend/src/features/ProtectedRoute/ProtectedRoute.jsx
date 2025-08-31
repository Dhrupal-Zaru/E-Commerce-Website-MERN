import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({children}) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('auth-token');
        if(token && token !== 'undefined' && token !== 'null') setIsAuthenticated(true);
        else setIsAuthenticated(false);
        setIsLoading(false)
    }, []);

    if(isLoading) return <p className='loading'>Loading...</p>
    if(!isAuthenticated) return <Navigate to='/login' replace/>

    return children
}
