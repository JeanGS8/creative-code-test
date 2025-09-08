import axios from "axios";
import type { ILoginResponse } from "../models/ILoginResponse";
import type { ILoginRequest } from "../models/ILoginRequest";
import type { IUsuarioResponse } from "../models/IUsuarioResponse";
import type { IUsuarioRequest } from "../models/IUsuarioRequest";

export const api = axios.create({
	baseURL: 'http://localhost:3000/'
});

export const authLogin = async ({ email, senha }: ILoginRequest): Promise<ILoginResponse> =>{
  const response = await api.post('auth/login', {email, senha});
  const data = response.data;
  return data;
}

export const findAllUsuarios = async (): Promise<IUsuarioResponse[]> =>{
  const token = localStorage.getItem('token');
  const response = await api.get('usuario', {
    headers: {
      Authorization: token,
    }});
  const data = response.data;
  return data;
}

export const findUsuarioById = async (id: number): Promise<IUsuarioResponse> =>{
  const token = localStorage.getItem('token');
  const response = await api.get(`usuario/${id}`, {
    headers: {
      Authorization: token,
    }});
  const data = response.data;
  console.log(data);
  return data;
}

export const createUsuario = async (usuario: IUsuarioRequest): Promise<IUsuarioResponse> =>{
  const token = localStorage.getItem('token');
  const response = await api.post('usuario', usuario, {
    headers: {
      Authorization: token,
    }});
  const data = response.data;
  return data;
}

export const updateUsuario = async (id: number, usuario: IUsuarioRequest): Promise<IUsuarioResponse> =>{
  const token = localStorage.getItem('token');
  const response = await api.put(`usuario/${id}`, usuario, {
    headers: {
      Authorization: token,
    }
  });
  const data = response.data;
  return data;
}

export const removeUsuario = async (id: number): Promise<void> => {
  const token = localStorage.getItem('token');
  const response = await api.delete(`usuario/${id}`, {
    headers: {
      Authorization: token,
    }
  });
  const data = response.data;
  return data;
}