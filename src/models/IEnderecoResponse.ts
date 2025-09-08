import type { Etnia } from "../enums/Etnia"

export interface IEnderecoResponse {
  id?: number,
  endereco: string,
  numero: number,
  complemento?: string,
  cep: string,
  cidade: string,
  estado: string,
  usuario: {
    id: number,
    nome: string,
    telefone: number,
    email: string,
    idade: number,
    peso: number,
    etnia: Etnia
  }
}