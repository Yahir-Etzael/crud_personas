import { Alert } from '@mui/material';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { domiciliosApi } from '../api/domiciliosApi';
import { DomicilioForm } from '../components/DomicilioForm';
import { PageHeader } from '../components/PageHeader';
import { DomicilioFormValues } from '../types/domicilio';

export function DomicilioCreatePage() {
  const { personaId } = useParams();
  const id = Number(personaId);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const initialValues: DomicilioFormValues = {
    calle: '',
    numeroExterior: '',
    numeroInterior: '',
    colonia: '',
    codigoPostal: '',
    municipio: '',
    estado: '',
    personaId: id
  };

  const handleSubmit = async (values: DomicilioFormValues) => {
    setLoading(true);
    setError('');
    try {
      await domiciliosApi.create({ ...values, personaId: id });
      navigate(`/personas/${id}/domicilios`, { state: { message: 'Domicilio creado correctamente' } });
    } catch {
      setError('No se pudo crear el domicilio. Verifica los datos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader title="Crear domicilio" />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <DomicilioForm defaultValues={initialValues} loading={loading} onSubmit={handleSubmit} onCancel={() => navigate(`/personas/${id}/domicilios`)} />
    </>
  );
}
