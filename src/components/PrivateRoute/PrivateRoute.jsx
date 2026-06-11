import {Navigate, Outlet} from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export function PrivateRoute(){
const { user } = useAuth();
return user ? <Outlet />: <Navigate to="/login" replace></Navigate>

}