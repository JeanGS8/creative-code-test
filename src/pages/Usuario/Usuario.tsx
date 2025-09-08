import { Link, useNavigate, useParams } from "react-router-dom";
import type { IUsuarioResponse } from "../../models/IUsuarioResponse";
import { useEffect, useState } from "react";
import { findUsuarioById, removeUsuario } from "../../services/usuarioService";
import "./Usuario.css"
import { removeEndereco } from "../../services/enderecoService";

const Usuario = () => {
  const { id } = useParams();
  const [ usuario, setUsuario ] = useState<IUsuarioResponse>();
  const [ userRole, setUserRole ] = useState<string>();
  const navigate = useNavigate();

  const excluirUsuario = async (id: number) => {
    await removeUsuario(id);
    localStorage.clear();
    navigate("/");
  }

  const excluirEndereco = async (id: number) => {
    await removeEndereco(id);
    if(usuario){
      setUsuario({
        ...usuario,
        endereco: usuario.endereco?.filter(end => end.id != id)
      })
    }
  }

  const getUsuario = async () => {
    setUsuario(await findUsuarioById(Number(id)));
  }

  useEffect(() => {
    getUsuario()
    
    const roleTemp = localStorage.getItem("role");
    if(roleTemp)
      setUserRole(roleTemp)
  }, [id])
  
  return (
    <>
      {usuario && (
        <div key={usuario.id} className="usuario-card">
          <div className="usuario-info">
            <h1>Usuário:</h1>
            <p>ID: {usuario.id}</p>
            <p>Nome: {usuario.nome}</p>
            <p>Email: {usuario.email}</p>
            <p>Role: {usuario.role.nome === "ADMIN" ? 'Admin' : 'Usuário'}</p>
            <p>Telefone: {usuario.telefone}</p>
            <p>Idade: {usuario.idade}</p>
            <p>Peso: {usuario.peso}</p>
            <p>Etnia: {usuario.etnia}</p>

            {userRole == "ADMIN" && (
            <div className="usuario-actions">
              <Link to={`/usuario/editar/${usuario.id}`} className="btn btn-editar">
                Editar
              </Link>
              <button onClick={() => excluirUsuario(usuario.id)} className="btn btn-excluir">
                Excluir
              </button>
            </div>
            )}

            <div className="usuario-add-endereco">
              <Link to={`/endereco/criar/${usuario.id}`} className="btn btn-criar-endereco">
                Adicionar Novo Endereço
              </Link>
            </div>

            {usuario.endereco && usuario.endereco.length > 0 && (
              <div className="usuario-enderecos">
                <h2>Endereços:</h2>
                {usuario.endereco.map((end, index) => (
                  <div key={index} className="endereco-card">
                    <p>Endereço: {end.endereco}</p>
                    <p>Número: {end.numero}</p>
                    <p>CEP: {end.cep}</p>
                    {end.complemento && (
                      <p>Complemento: {end.complemento}</p>
                    )}
                    <p>Cidade: {end.cidade}</p>
                    <p>Estado: {end.estado}</p>
                    <div className="endereco-actions">
                      <Link to={`/endereco/editar/${usuario.id}/${end.id}`} className="btn btn-editar">
                        Editar
                      </Link>
                      <button onClick={() => excluirEndereco(end.id)} className="btn btn-excluir">
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export {Usuario};