import { useEffect } from "react";
import type { ILoginRequest } from "../../models/ILoginRequest";
import { authLogin } from "../../services/usuarioService";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { Input } from "../../components/Common/Input/Input";
import "./Login.css"
import { useForm } from "react-hook-form";

interface JwtPayload {
  sub: number;
  email: string;
  role: string;
}

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ILoginRequest>();
  const navigate = useNavigate();

  const onSubmit = async (data: ILoginRequest) => {
    try{
      const response = await authLogin(data);

      localStorage.setItem('token', response.token);

      const decoded: JwtPayload = jwtDecode(response.token)
      localStorage.setItem('role', decoded.role);
      localStorage.setItem('id', decoded.sub.toString());

      if(decoded.role != "ADMIN")
        navigate(`/usuario/${decoded.sub}`);
      navigate('/dashboard');
    }
    catch(err){
      console.log(err);
    }
  }

  useEffect(() =>{
    const token = localStorage.getItem('token');
    if(token){
      navigate('/dashboard');
    }
  }, [])

  return(
    <main>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Email"
          type="email"
          {...register("email", {
            required: {value: true, message: "Email é obrigatório"},
            pattern: {value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Digite um email válido"}
          })}
        />
        {errors.email && (
          <span className="error">{errors.email.message}</span>
        )}

        <Input
          label="Senha"
          type="password"
          {...register("senha", {
            required: {value: true, message: "A senha é obrigatória"}
          })}
        />
        {errors.senha && (
          <span className="error">{errors.senha.message}</span>
        )}
        <button type="submit" className="btn-login">Entrar</button>
      </form>
    </main>
  )
}

export {Login};