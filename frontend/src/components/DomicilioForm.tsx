import { Button, Grid, Paper, Stack, TextField } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import { DomicilioFormValues } from '../types/domicilio';

interface DomicilioFormProps {
  defaultValues: DomicilioFormValues;
  loading?: boolean;
  onSubmit: (values: DomicilioFormValues) => Promise<void> | void;
  onCancel: () => void;
}

export function DomicilioForm({ defaultValues, loading = false, onSubmit, onCancel }: DomicilioFormProps) {
  const { control, handleSubmit, formState: { errors } } = useForm<DomicilioFormValues>({ defaultValues });

  return (
    <Paper sx={{ p: 3 }} variant="outlined">
      <Stack component="form" spacing={3} onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Controller
              name="calle"
              control={control}
              rules={{ required: 'La calle es obligatoria' }}
              render={({ field }) => (
                <TextField {...field} label="Calle" fullWidth error={!!errors.calle} helperText={errors.calle?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <Controller
              name="numeroExterior"
              control={control}
              rules={{ required: 'El numero exterior es obligatorio' }}
              render={({ field }) => (
                <TextField {...field} label="Numero exterior" fullWidth error={!!errors.numeroExterior} helperText={errors.numeroExterior?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <Controller
              name="numeroInterior"
              control={control}
              render={({ field }) => <TextField {...field} label="Numero interior" fullWidth />}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="colonia"
              control={control}
              rules={{ required: 'La colonia es obligatoria' }}
              render={({ field }) => (
                <TextField {...field} label="Colonia" fullWidth error={!!errors.colonia} helperText={errors.colonia?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="codigoPostal"
              control={control}
              rules={{ required: 'El codigo postal es obligatorio' }}
              render={({ field }) => (
                <TextField {...field} label="Codigo postal" fullWidth error={!!errors.codigoPostal} helperText={errors.codigoPostal?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="municipio"
              control={control}
              rules={{ required: 'El municipio es obligatorio' }}
              render={({ field }) => (
                <TextField {...field} label="Municipio" fullWidth error={!!errors.municipio} helperText={errors.municipio?.message} />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="estado"
              control={control}
              rules={{ required: 'El estado es obligatorio' }}
              render={({ field }) => (
                <TextField {...field} label="Estado" fullWidth error={!!errors.estado} helperText={errors.estado?.message} />
              )}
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
