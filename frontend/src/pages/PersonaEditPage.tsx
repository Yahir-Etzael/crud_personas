import { Alert, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { personasApi } from '../api/personasApi';
import { PageHeader } from '../components/PageHeader';
import { PersonaForm } from '../components/PersonaForm';
import { PersonaFormValues } from '../types/persona';

export function PersonaEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const personaId = Number(id);
  const [values, setValues] = useState<PersonaFormValues | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    personasApi.get(personaId)
      .then((persona) => setValues({
        nombre: persona.nombre,
        apellidoPaterno: persona.apellidoPaterno,
        apellidoMaterno: persona.apellidoMaterno ?? '',
        curp: persona.curp,
        rfc: persona.rfc,
        fechaNacimiento: persona.fechaNacimiento,
        correoElectronico: persona.correoElectronico,
        telefono: persona.telefono ?? ''
      }))
      .catch(() => setError('No se pudo cargar la persona'));
  }, [personaId]);

  const handleSubmit = async (formValues: PersonaFormValues) => {
    setLoading(true);
    setError('');
    try {
      await personasApi.update(personaId, formValues);
      navigate('/', { state: { message: 'Persona actualizada correctamente' } });
    } catch {
      setError('No se pudo actualizar la persona. Verifica los datos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader title="Editar persona" />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {!values ? <CircularProgress /> : (
        <PersonaForm defaultValues={values} loading={loading} onSubmit={handleSubmit} onCancel={() => navigate('/')} />
      )}
    </>
  );
}
