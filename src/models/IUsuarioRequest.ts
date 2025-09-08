import type { Etnia } from "../enums/Etnia";
import type { Role } from "../enums/userRole";

export interface IUsuarioRequest {
  id?: number,
  nome: string,
  telefone: string,
  email: string,
  senha: string,
  idade: number,
  peso: string,
  etnia: Etnia,
  role: Role,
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