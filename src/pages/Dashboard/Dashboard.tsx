import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { findAllUsuarios, removeUsuario } from "../../services/usuarioService";
import type { IUsuarioResponse } from "../../models/IUsuarioResponse";
import "./Dashboard.css";

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [usuarios, setUsuarios] = useState<IUsuarioResponse[]>([]);

  const findAll = async () => {
    const response = await findAllUsuarios();
    console.log(response);
    if(response)
      setUsuarios(response);
  }

  const excluirUsuario = async (id: number) => {
    await removeUsuario(id);
    await findAll();
    localStorage.clear();
    navigate("/")
  }

  useEffect(() => {
    const token = localStorage.getItem("token");

    if(!token){
      navigate('/');
    }
    else{
      try{
        findAll();
      }
      catch(err){
        console.log(err);
        localStorage.clear();
      }
    }
  }, [location.pathname]);
  
  return (
    <>
      {usuarios.map((usuario) => (
        <div key={usuario.id} className="usuario-card">
          <div className="usuario-info">
            <p>ID: {usuario.id}</p>
            <p>Nome: {usuario.nome}</p>
            <p>Email: {usuario.email}</p>
            <p>Role: {usuario.role.nome == "ADMIN"? 'Admin' : 'Usuário'}</p>
            <p>Telefone: {usuario.telefone}</p>
            <p>Idade: {usuario.idade}</p>
            <p>Peso: {usuario.peso}</p>
            <p>Etnia: {usuario.etnia}</p>
          </div>
          <div className="usuario-actions">
            <Link to={`/usuario/editar/${usuario.id}`} className="btn btn-editar">
              Editar
            </Link>
            <Link to={`/usuario/${usuario.id}`} className="btn btn-visualizar">
              visualizar
            </Link>
            <button onClick={() => excluirUsuario(usuario.id)} className="btn btn-excluir">
              Excluir
            </button>
          </div>
        </div>
      ))}
    </>
  )
}

export {Dashboard};