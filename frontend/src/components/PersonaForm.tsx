import { Button, Grid, Paper, Stack, TextField } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import { PersonaFormValues } from '../types/persona';

interface PersonaFormProps {
  defaultValues: PersonaFormValues;
  loading?: boolean;
  onSubmit: (values: PersonaFormValues) => Promise<void> | void;
  onCancel: () => void;
}

export function PersonaForm({ defaultValues, loading = false, onSubmit, onCancel }: PersonaFormProps) {
  const { control, handleSubmit, formState: { errors } } = useForm<PersonaFormValues>({ defaultValues });

  return (
    <Paper sx={{ p: 3 }} variant="outlined">
      <Stack component="form" spacing={3} onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Controller
              name="nombre"
              control={control}
              rules={{ required: 'El nombre es obligatorio' }}
              render={({ field }) => (
                <TextField {...field} label="Nombre" fullWidth error={!!errors.nombre} helperText={errors.nombre?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="apellidoPaterno"
              control={control}
              rules={{ required: 'El apellido paterno es obligatorio' }}
              render={({ field }) => (
                <TextField {...field} label="Apellido paterno" fullWidth error={!!errors.apellidoPaterno} helperText={errors.apellidoPaterno?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="apellidoMaterno"
              control={control}
              render={({ field }) => <TextField {...field} label="Apellido materno" fullWidth />}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="curp"
              control={control}
              rules={{
                required: 'La CURP es obligatoria',
                minLength: { value: 18, message: 'Debe tener 18 caracteres' },
                maxLength: { value: 18, message: 'Debe tener 18 caracteres' }
              }}
              render={({ field }) => (
                <TextField {...field} label="CURP" fullWidth error={!!errors.curp} helperText={errors.curp?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="rfc"
              control={control}
              rules={{ required: 'El RFC es obligatorio', minLength: { value: 12, message: 'Minimo 12 caracteres' } }}
              render={({ field }) => (
                <TextField {...field} label="RFC" fullWidth error={!!errors.rfc} helperText={errors.rfc?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="fechaNacimiento"
              control={control}
              rules={{ required: 'La fecha es obligatoria' }}
              render={({ field }) => (
                <TextField {...field} label="Fecha de nacimiento" type="date" fullWidth InputLabelProps={{ shrink: true }} error={!!errors.fechaNacimiento} helperText={errors.fechaNacimiento?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="correoElectronico"
              control={control}
              rules={{ required: 'El correo es obligatorio', pattern: { value: /\S+@\S+\.\S+/, message: 'Correo no valido' } }}
              render={({ field }) => (
                <TextField {...field} label="Correo electronico" fullWidth error={!!errors.correoElectronico} helperText={errors.correoElectronico?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="telefono"
              control={control}
              render={({ field }) => <TextField {...field} label="Telefono" fullWidth />}
            />
          </Grid>
        </Grid>
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button onClick={onCancel}>Cancelar</Button>
          <Button type="submit" variant="contained" disabled={loading}>
            Guardar
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
