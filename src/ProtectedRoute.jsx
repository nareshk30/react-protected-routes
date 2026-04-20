import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {

    const userInfo = useSelector((state) => state.user);
    console.log("Checking authentication for user:", userInfo.email);
    console.log("Checking authentication for user:", userInfo.password);
    if (!userInfo.email && !userInfo.password) {
        console.log("User not authenticated, redirecting to login.");
        return <Navigate to="/login" />;
    }
    console.log("User authenticated, redirecting to protected route.");
    return <Outlet />;
}

export default ProtectedRoute
