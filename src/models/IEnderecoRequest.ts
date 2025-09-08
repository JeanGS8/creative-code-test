export interface IEnderecoRequest {
  id?: number,
  endereco: string,
  numero: number,
  complemento?: string,
  cep: string,
  cidade: string,
  estado: string,
  usuarioId: number
}