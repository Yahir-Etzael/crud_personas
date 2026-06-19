import { Alert } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { personasApi } from '../api/personasApi';
import { PageHeader } from '../components/PageHeader';
import { PersonaForm } from '../components/PersonaForm';
import { PersonaFormValues } from '../types/persona';

const initialValues: PersonaFormValues = {
  nombre: '',
  apellidoPaterno: '',
  apellidoMaterno: '',
  curp: '',
  rfc: '',
  fechaNacimiento: '',
  correoElectronico: '',
  telefono: ''
};

export function PersonaCreatePage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: PersonaFormValues) => {
    setLoading(true);
    setError('');
    try {
      await personasApi.create(values);
      navigate('/', { state: { message: 'Persona creada correctamente' } });
    } catch {
      setError('No se pudo crear la persona. Verifica los datos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader title="Crear persona" />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <PersonaForm defaultValues={initialValues} loading={loading} onSubmit={handleSubmit} onCancel={() => navigate('/')} />
    </>
  );
}
