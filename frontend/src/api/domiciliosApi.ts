import { http } from './http';
import { Domicilio, DomicilioFormValues } from '../types/domicilio';

export const domiciliosApi = {
  listByPersona: async (personaId: number) => {
    const { data } = await http.get<Domicilio[]>(`/personas/${personaId}/domicilios`);
    return data;
  },
  get: async (id: number) => {
    const { data } = await http.get<Domicilio>(`/domicilios/${id}`);
    return data;
  },
  create: async (values: DomicilioFormValues) => {
    const { data } = await http.post<Domicilio>('/domicilios', values);
    return data;
  },
  update: async (id: number, values: DomicilioFormValues) => {
    const { data } = await http.put<Domicilio>(`/domicilios/${id}`, values);
    return data;
  },
  remove: async (id: number) => {
    await http.delete(`/domicilios/${id}`);
  }
};
