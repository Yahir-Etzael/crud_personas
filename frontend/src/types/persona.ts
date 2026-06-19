export interface Persona {
  id: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno?: string;
  curp: string;
  rfc: string;
  fechaNacimiento: string;
  correoElectronico: string;
  telefono?: string;
}

export type PersonaFormValues = Omit<Persona, 'id'>;
