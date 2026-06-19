import { Alert, AlertColor, Snackbar } from '@mui/material';

export interface SnackbarState {
  open: boolean;
  message: string;
  severity: AlertColor;
}

interface AppSnackbarProps {
  snackbar: SnackbarState;
  onClose: () => void;
}

export function AppSnackbar({ snackbar, onClose }: AppSnackbarProps) {
  return (
    <Snackbar
      open={snackbar.open}
      autoHideDuration={3500}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
    >
      <Alert onClose={onClose} severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
        {snackbar.message}
      </Alert>
    </Snackbar>
  );
}
