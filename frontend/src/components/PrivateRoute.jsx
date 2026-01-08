import React from 'react'

const PrivateRoute = ({ children }) => {
    // Simply render children - authentication check happens on backend
    // If user is not authenticated, backend will return 401 and frontend can handle
    return children
}

export default PrivateRoute
