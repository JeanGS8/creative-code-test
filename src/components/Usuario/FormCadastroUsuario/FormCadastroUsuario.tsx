import { Input } from "../../Common/Input/Input";
import { Etnia } from "../../../enums/Etnia";
import "./FormCadastroUsuario.css";
import type { FieldErrors, UseFormHandleSubmit, UseFormRegister } from "react-hook-form";
import type { IUsuarioRequest } from "../../../models/IUsuarioRequest";
import { Role } from "../../../enums/Role";

interface IProp {
  register: UseFormRegister<IUsuarioRequest>,
  handleSubmit: ReturnType<UseFormHandleSubmit<IUsuarioRequest>>,
  errors: FieldErrors<IUsuarioRequest>,
  modo: "Criar" | "Editar"
}

const FormCadastroUsuario: React.FC<IProp> = ({register, handleSubmit, errors, modo}) => {

  return(
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <Input
          label="Nome"
          type="text"
          {...register("nome", {
            required: {value: true, message: "O nome é obrigatório"}
          })}
        />
        {errors.nome && (
          <span className="error">{errors.nome.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="Telefone"
          type="text"
          {...register("telefone", {
            required: {value: true, message: "O telefone é obrigatório"},
            minLength: {value: 8, message: "O telefone precisa ter pelo menos 8 caracteres"},
            validate: value => !isNaN(Number(value)) || "Digite um número válido"
          })}
        />
        {errors.telefone && (
          <span className="error">{errors.telefone.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="Email"
          type="email"
          {...register("email", {
            required: {value: true, message: "O email é obrigatório"},
            pattern: {value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Digite um email válido"}
          })}
        />
        {errors.email && (
          <span className="error">{errors.email.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="Senha"
          type="password"
          {...register("senha", {
            required: {value: true, message: "A senha é obrigatória"},
            minLength: {value: 6, message: "A senha precisa ter pelo menos 6 caracteres"}
          })}
        />
        {errors.senha && (
          <span className="error">{errors.senha.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="Idade"
          type="text"
          {...register("idade", {
            required: {value: true, message: "A idade é obrigatória"},
            validate: value => !isNaN(Number(value)) || "Digite um número válido"
          })}
        />
        {errors.idade && (
          <span className="error">{errors.idade.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="Peso"
          type="text"
          {...register("peso", {
            required: {value: true, message: "O peso é obrigatório"},
            validate: value => !isNaN(Number(value)) || "Digite um número válido"
          })}
        />
        {errors.peso && (
          <span className="error">{errors.peso.message}</span>
        )}
      </div>

      <div className="input-group">
        <label>Etnia:</label>
        <select
          id="etnia"
          {...register("etnia", { required: true })}
        >
          {Object.values(Etnia).map((valor, index) => (
            <option key={index} value={valor}>{valor}</option>
          ))}
        </select>
        {errors.etnia && (
          <span className="error">{errors.etnia.message}</span>
        )}
      </div>

      <div className="input-group">
        <label htmlFor="role">Role:</label>
        <select
          id="role" 
          {...register("role", { required: true })}
        >
          {Object.values(Role).map((valor) => (
            <option key={valor} value={valor}>
              {valor === 1 ? "Usuário" : "Admin"}
            </option>
          ))}
        </select>
        {errors.role && (
          <span className="error">{errors.role.message}</span>
        )}
      </div>

      <input type="submit" value={`${modo} usuário`} />
    </form>
  )
}

export {FormCadastroUsuario};