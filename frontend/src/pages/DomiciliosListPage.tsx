import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Alert, Button, IconButton, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { domiciliosApi } from '../api/domiciliosApi';
import { personasApi } from '../api/personasApi';
import { AppSnackbar, SnackbarState } from '../components/AppSnackbar';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { PageHeader } from '../components/PageHeader';
import { Domicilio } from '../types/domicilio';
import { Persona } from '../types/persona';

export function DomiciliosListPage() {
  const { personaId } = useParams();
  const id = Number(personaId);
  const location = useLocation();
  const navigate = useNavigate();
  const [persona, setPersona] = useState<Persona | null>(null);
  const [domicilios, setDomicilios] = useState<Domicilio[]>([]);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: '',
    severity: 'success'
  });

  const loadData = async () => {
    try {
      const [personaData, domiciliosData] = await Promise.all([
        personasApi.get(id),
        domiciliosApi.listByPersona(id)
      ]);
      setPersona(personaData);
      setDomicilios(domiciliosData);
    } catch {
      setError('No se pudieron cargar los domicilios');
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  useEffect(() => {
    const state = location.state as { message?: string } | null;
    if (state?.message) {
      setSnackbar({ open: true, message: state.message, severity: 'success' });
      navigate('.', { replace: true, state: null });
    }
  }, [location.state, navigate]);

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await domiciliosApi.remove(deleteId);
      setDeleteId(null);
      setSnackbar({ open: true, message: 'Domicilio eliminado correctamente', severity: 'success' });
      loadData();
    } catch {
      setSnackbar({ open: true, message: 'No se pudo eliminar el domicilio', severity: 'error' });
    }
  };

  return (
    <>
      <PageHeader
        title="Domicilios"
        subtitle={persona ? `${persona.nombre} ${persona.apellidoPaterno}` : undefined}
        action={
          <Stack direction="row" spacing={1}>
            <Button component={Link} to="/" startIcon={<ArrowBackIcon />}>Volver</Button>
            <Button component={Link} to={`/personas/${id}/domicilios/nuevo`} variant="contained" startIcon={<AddIcon />}>
              Crear domicilio
            </Button>
          </Stack>
        }
      />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Calle</TableCell>
              <TableCell>Colonia</TableCell>
              <TableCell>Municipio</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {domicilios.map((domicilio) => (
              <TableRow key={domicilio.id} hover>
                <TableCell>{domicilio.calle} {domicilio.numeroExterior} {domicilio.numeroInterior}</TableCell>
                <TableCell>{domicilio.colonia}</TableCell>
                <TableCell>{domicilio.municipio}</TableCell>
                <TableCell>{domicilio.estado}</TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Tooltip title="Editar">
                      <IconButton component={Link} to={`/personas/${id}/domicilios/${domicilio.id}/editar`} color="secondary">
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Eliminar">
                      <IconButton color="error" onClick={() => setDeleteId(domicilio.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <ConfirmDialog
        open={deleteId !== null}
        title="Eliminar domicilio"
        message="Esta accion eliminara el domicilio seleccionado."
        onCancel={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />
      <AppSnackbar snackbar={snackbar} onClose={() => setSnackbar((current) => ({ ...current, open: false }))} />
    </>
  );
}
