import { Input } from "../../Common/Input/Input";
import "./FormCadastroEndereco.css";
import type { IEnderecoRequest } from "../../../models/IEnderecoRequest";
import type { FieldErrors, UseFormHandleSubmit, UseFormRegister } from "react-hook-form";

interface IProp {
  register: UseFormRegister<IEnderecoRequest>,
  handleSubmit: ReturnType<UseFormHandleSubmit<IEnderecoRequest>>,
  errors: FieldErrors<IEnderecoRequest>,
  modo: "Criar" | "Editar"
}

const FormCadastroEndereco: React.FC<IProp> = ({register, handleSubmit, errors, modo}) => {

  return(
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <Input
          label="Endereco"
          type="text"
          {...register("endereco", {
            required: {value: true, message: "O endereco é obrigatório"}
          })}
        />
        {errors.endereco && (
          <span className="error">{errors.endereco.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="Numero"
          type="number"
          {...register("numero", {
            required: {value: true, message: "O numero é obrigatório"},
            validate: value => !isNaN(Number(value)) || "Digite um número válido"
          })}
        />
        {errors.numero && (
          <span className="error">{errors.numero.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="Complemento"
          type="text"
          {...register("complemento")}
        />
        {errors.complemento && (
          <span className="error">{errors.complemento.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="CEP"
          type="text"
          {...register("cep", {
            required: {value: true, message: "O CEP é obrigatório"},
            pattern: {
              value: /^\d{5}-\d{3}$/, // 5 números, hífen, 3 números
              message: "Digite um CEP válido no formato 12345-678"
            }
          })}
        />
        {errors.cep && (
          <span className="error">{errors.cep.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="Cidade"
          type="text"
          {...register("cidade", {
            required: {value: true, message: "A cidade é obrigatória"}
          })}
        />
        {errors.cidade && (
          <span className="error">{errors.cidade.message}</span>
        )}
      </div>

      <div className="input-group">
        <Input
          label="Estado"
          type="text"
          {...register("estado", {
            required: {value: true, message: "O estado é obrigatório"}
          })}
        />
        {errors.estado && (
          <span className="error">{errors.estado.message}</span>
        )}
      </div>

      <input type="submit" value={`${modo} endereço`} />
    </form>
  )
}

export {FormCadastroEndereco};