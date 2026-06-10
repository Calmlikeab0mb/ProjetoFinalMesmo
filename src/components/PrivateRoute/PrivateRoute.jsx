import {Navigate, Outlet} from "react-router-dom";
import {useAuth} from "../../hooks/useAuth";

export function privateRoute(){
const { user } = useAuth();
return user ? <Outlet />: <Navigate to="/login" replace></Navigate>

}