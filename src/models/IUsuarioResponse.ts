export interface IUsuarioResponse {
  id: number,
  nome: string,
  telefone: string,
  email: string,
  idade: number,
  peso: string,
  etnia: string,
  role: {
    id: number,
    nome: string
  },
  endereco?: {
    id: number,
    endereco: string,
    numero: number,
    complemento?: string,
    cep: string,
    cidade: string,
    estado: string
  }[]
}