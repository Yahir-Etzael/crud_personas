export interface Domicilio {
  id: number;
  calle: string;
  numeroExterior: string;
  numeroInterior?: string;
  colonia: string;
  codigoPostal: string;
  municipio: string;
  estado: string;
  personaId: number;
}

export type DomicilioFormValues = Omit<Domicilio, 'id'>;
