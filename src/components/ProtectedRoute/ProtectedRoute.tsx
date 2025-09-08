import { jwtDecode } from "jwt-decode";
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: ReactNode; // <- importante para receber JSX
  requiredRole?: boolean;
}

interface JwtPayload {
  exp: number;
  sub: number;
  email: string;
  role: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({children, requiredRole = false}) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const id = localStorage.getItem('id');

  if(!token || !role){
    localStorage.clear();
    return <Navigate to="/" replace />
  }
  
  const decode: JwtPayload = jwtDecode(token!);

  if(decode.exp * 1000 < Date.now()){
    localStorage.clear();
    return <Navigate to="/" replace />
  }
  
  
  if(requiredRole && role != 'ADMIN'){
    return <Navigate to={`/usuario/${id}`} replace />
  }


  return children;
}

export {ProtectedRoute};