import { useNavigate, useParams } from "react-router-dom";
import { FormCadastroEndereco } from "../../components/Endereco/FormCadastroEndereco/FormCadastroEndereco";
import { useEffect } from "react";
import type { IEnderecoRequest } from "../../models/IEnderecoRequest";
import { createEndereco, findEnderecoById, updateEndereco } from "../../services/enderecoService";
import { useForm } from "react-hook-form";

const CreateEndereco = () => {
  const { userId } = useParams();
  const { enderecoId } = useParams();
  const navigate = useNavigate();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<IEnderecoRequest>({
    defaultValues: {
      cep: "",
      cidade: "",
      complemento: undefined,
      endereco: "",
      estado: "",
      id: undefined,
      numero: undefined,
      usuarioId: Number(userId)
    }
  });
    
  const onSubmit = async (data: IEnderecoRequest) => {
    console.log(data)
    if(enderecoId)
      await updateEndereco(Number(enderecoId), data);
    else
      await createEndereco(data);
    navigate(`/usuario/${userId}`);
  }


  const findEnd = async () => {
    const enderecoResponse = await findEnderecoById(Number(enderecoId))
    if(enderecoResponse){
      reset({
        ...enderecoResponse
      });
    }
  }

  useEffect(() => {
    findEnd()
  }, [enderecoId])

  return(
    <main>
      <FormCadastroEndereco
        register={register}
        handleSubmit={handleSubmit(onSubmit)}
        errors={errors}
        modo={enderecoId? "Editar" : "Criar"}
      />
    </main>
  )
}

export {CreateEndereco};