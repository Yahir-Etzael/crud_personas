import { Alert, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { domiciliosApi } from '../api/domiciliosApi';
import { DomicilioForm } from '../components/DomicilioForm';
import { PageHeader } from '../components/PageHeader';
import { DomicilioFormValues } from '../types/domicilio';

export function DomicilioEditPage() {
  const { personaId, domicilioId } = useParams();
  const id = Number(personaId);
  const domicilioIdNumber = Number(domicilioId);
  const navigate = useNavigate();
  const [values, setValues] = useState<DomicilioFormValues | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    domiciliosApi.get(domicilioIdNumber)
      .then((domicilio) => setValues({
        calle: domicilio.calle,
        numeroExterior: domicilio.numeroExterior,
        numeroInterior: domicilio.numeroInterior ?? '',
        colonia: domicilio.colonia,
        codigoPostal: domicilio.codigoPostal,
        municipio: domicilio.municipio,
        estado: domicilio.estado,
        personaId: id
      }))
      .catch(() => setError('No se pudo cargar el domicilio'));
  }, [domicilioIdNumber, id]);

  const handleSubmit = async (formValues: DomicilioFormValues) => {
    setLoading(true);
    setError('');
    try {
      await domiciliosApi.update(domicilioIdNumber, { ...formValues, personaId: id });
      navigate(`/personas/${id}/domicilios`, { state: { message: 'Domicilio actualizado correctamente' } });
    } catch {
      setError('No se pudo actualizar el domicilio. Verifica los datos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader title="Editar domicilio" />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {!values ? <CircularProgress /> : (
        <DomicilioForm defaultValues={values} loading={loading} onSubmit={handleSubmit} onCancel={() => navigate(`/personas/${id}/domicilios`)} />
      )}
    </>
  );
}
