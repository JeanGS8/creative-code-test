import { FormCadastroUsuario } from "../../components/Usuario/FormCadastroUsuario/FormCadastroUsuario";
import { useForm } from "react-hook-form";
import type { IUsuarioRequest } from "../../models/IUsuarioRequest";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createUsuario, findUsuarioById, updateUsuario } from "../../services/usuarioService";
import type { Etnia } from "../../enums/Etnia";
import { Role } from "../../enums/Role";

const CreateUsuario = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<IUsuarioRequest>({
    defaultValues: {
      nome: '',
      email: '',
      telefone: '',
      senha: '',
      idade: undefined,
      peso: '',
      etnia: "Outra",
      role: 1,
    }
  });
    
  const onSubmit = async (data: IUsuarioRequest) => {
    console.log(data)

    if(id)
      await updateUsuario(Number(id), data);
    else
      await createUsuario(data);
    
    navigate("/");
  }
  const findUser = async () => {
      const userResponse = await findUsuarioById(Number(id));
      if(userResponse){
        reset({
          email: userResponse.email,
          endereco: userResponse.endereco,
          etnia: userResponse.etnia as Etnia,
          id: userResponse.id,
          idade: userResponse.idade,
          nome: userResponse.nome,
          peso: userResponse.peso,
          role: userResponse.role.nome == "ADMIN" ? Role.ADMIN : Role.USUARIO,
          telefone: userResponse.telefone
        })
      }
    }

  useEffect(() => {
    if(id){
      findUser()
    }
    else{
      reset({
        nome: '',
        telefone: '',
        email: '',
        senha: '',
        idade: undefined,
        peso: '',
        etnia: "Outra",
        role: Role.USUARIO
      })
    }
  }, [id])
    
  return(
    <main>
      <FormCadastroUsuario
        register={register}
        handleSubmit={handleSubmit(onSubmit)}
        errors={errors}
        modo={id? "Editar" : "Criar"}
      />
    </main>
  )
}

export {CreateUsuario};