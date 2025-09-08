import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useEffect, useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [storage, setStorage] = useState<{token: string, role: string}>({
    token: "",
    role: ""
  });
  
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if(token && role)
        setStorage({token: token, role: role})
    else
      setStorage({token: "", role: ""})
    
  }, [location.pathname])

  const logout = () => {
    localStorage.clear();
    setStorage({token: "", role: ""})
    navigate('/');
  }

  if(!storage.token)
    return null;


  return(
    <nav>
      <ul>
        <li>
          <Link to="/dashboard">Home</Link>
        </li>
        {storage.role == "ADMIN" && (
          <li>
            <Link to="/usuario/criar">Criar usuário</Link>
          </li>
        )}
        <li className="logout">
          <button onClick={logout}>Logout</button>
        </li>
      </ul>
    </nav>
  )
}

export {Navbar};