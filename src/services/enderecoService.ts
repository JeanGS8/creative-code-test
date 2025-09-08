import axios from "axios";
import type { IEnderecoRequest } from "../models/IEnderecoRequest";
import type { IEnderecoResponse } from "../models/IEnderecoResponse";

export const api = axios.create({
	baseURL: 'http://localhost:3000/'
});

export const findEnderecoById = async (id: number): Promise<IEnderecoResponse> => {
  const token = localStorage.getItem('token');
  const response = await api.get(`endereco/${id}`, {
    headers: {
      Authorization: token,
    }
  })
  const data = response.data;
  return data;
}

export const removeEndereco = async (id: number): Promise<void> => {
  const token = localStorage.getItem('token');
  const response = await api.delete(`endereco/${id}`, {
    headers: {
      Authorization: token,
    }
  })
  const data = response.data;
  return data;
}

export const createEndereco = async (endereco: IEnderecoRequest): Promise<IEnderecoResponse> =>{
  const token = localStorage.getItem('token');
  const response = await api.post('endereco', endereco, {
    headers: {
      Authorization: token,
    }});
  const data = response.data;
  return data;
}

export const updateEndereco = async (id: number, endereco: IEnderecoRequest): Promise<IEnderecoResponse> =>{
  const token = localStorage.getItem('token');
  const response = await api.put(`endereco/${id}`, endereco, {
    headers: {
      Authorization: token,
    }
  });
  const data = response.data;
  return data;
}