import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import HomeIcon from '@mui/icons-material/Home';
import { Alert, Button, IconButton, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { personasApi } from '../api/personasApi';
import { AppSnackbar, SnackbarState } from '../components/AppSnackbar';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { PageHeader } from '../components/PageHeader';
import { Persona } from '../types/persona';

export function PersonasListPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: '',
    severity: 'success'
  });

  const loadPersonas = async () => {
    try {
      setPersonas(await personasApi.list());
    } catch {
      setError('No se pudo cargar el listado de personas');
    }
  };

  useEffect(() => {
    loadPersonas();
  }, []);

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
      await personasApi.remove(deleteId);
      setDeleteId(null);
      setSnackbar({ open: true, message: 'Persona eliminada correctamente', severity: 'success' });
      loadPersonas();
    } catch {
      setSnackbar({ open: true, message: 'No se pudo eliminar la persona', severity: 'error' });
    }
  };

  return (
    <>
      <PageHeader
        title="Personas"
        subtitle="Administracion de personas registradas"
        action={
          <Button component={Link} to="/personas/nueva" variant="contained" startIcon={<AddIcon />}>
            Crear persona
          </Button>
        }
      />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>CURP</TableCell>
              <TableCell>RFC</TableCell>
              <TableCell>Correo</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {personas.map((persona) => (
              <TableRow key={persona.id} hover>
                <TableCell>{persona.nombre} {persona.apellidoPaterno} {persona.apellidoMaterno}</TableCell>
                <TableCell>{persona.curp}</TableCell>
                <TableCell>{persona.rfc}</TableCell>
                <TableCell>{persona.correoElectronico}</TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Tooltip title="Domicilios">
                      <IconButton component={Link} to={`/personas/${persona.id}/domicilios`} color="primary">
                        <HomeIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Editar">
                      <IconButton component={Link} to={`/personas/${persona.id}/editar`} color="secondary">
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Eliminar">
                      <IconButton color="error" onClick={() => setDeleteId(persona.id)}>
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
        title="Eliminar persona"
        message="Esta accion eliminara tambien sus domicilios asociados."
        onCancel={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />
      <AppSnackbar snackbar={snackbar} onClose={() => setSnackbar((current) => ({ ...current, open: false }))} />
    </>
  );
}
