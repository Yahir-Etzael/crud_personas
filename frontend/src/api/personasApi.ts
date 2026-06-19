import { http } from './http';
import { Persona, PersonaFormValues } from '../types/persona';

export const personasApi = {
  list: async () => {
    const { data } = await http.get<Persona[]>('/personas');
    return data;
  },
  get: async (id: number) => {
    const { data } = await http.get<Persona>(`/personas/${id}`);
    return data;
  },
  create: async (values: PersonaFormValues) => {
    const { data } = await http.post<Persona>('/personas', values);
    return data;
  },
  update: async (id: number, values: PersonaFormValues) => {
    const { data } = await http.put<Persona>(`/personas/${id}`, values);
    return data;
  },
  remove: async (id: number) => {
    await http.delete(`/personas/${id}`);
  }
};
