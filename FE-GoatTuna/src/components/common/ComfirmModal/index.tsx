import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Button,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import { DialogProps } from '@mui/material';
import React from 'react';

export interface ConfirmModalProps extends DialogProps {
  open: boolean;
  title?: string;
  cancelLabel?: string;
  confirmLabel?: string;
  disableBackdropClick?: boolean;
  variant?: 'default' | 'destructive';
  onCancel?: () => void;
  onConfirm?: () => void;
  onClose: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title = 'Confirm Action',
  children,
  cancelLabel = 'Cancel',
  confirmLabel = 'Confirm',
  disableBackdropClick = false,
  variant = 'default',
  onCancel,
  onConfirm,
  onClose,
  disableEscapeKeyDown = false,
  ...dialogProps
}) => {
  const handleCancel = () => {
    onCancel?.();
    onClose();
  };

  const handleConfirm = () => {
    onConfirm?.();
    onClose();
  };

  const handleClose = (_event: React.SyntheticEvent, reason?: string) => {
    if (reason === 'backdropClick' && disableBackdropClick) {
      return;
    }
    onClose();
  };

  const getConfirmButtonProps = () => {
    const baseProps = {
      onClick: handleConfirm,
      variant: 'contained' as const,
      sx: {
        minWidth: 80,
        textTransform: 'none',
        fontWeight: 600,
        borderRadius: 2,
      },
    };

    if (variant === 'destructive') {
      return {
        ...baseProps,
        color: 'error' as const,
      };
    }

    return {
      ...baseProps,
      color: 'primary' as const,
    };
  };

  const shouldShowActions = onCancel || onConfirm;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      disableEscapeKeyDown={disableEscapeKeyDown}
      PaperProps={{
        sx: {
          borderRadius: 3,
        },
      }}
      {...dialogProps}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 1,
        }}
      >
        <DialogTitle
          sx={{
            p: 2,
            fontSize: '1.25rem',
            fontWeight: 600,
            flex: 1,
          }}
        >
          {title}
        </DialogTitle>

        <IconButton onClick={onClose} sx={{ mr: 1 }} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent dividers={false} sx={{ pt: 0, pb: shouldShowActions ? 1 : 2 }}>
        <DialogContentText component="div">{children}</DialogContentText>
      </DialogContent>

      {shouldShowActions && (
        <DialogActions sx={{ p: 2, gap: 1, justifyContent: 'flex-end' }}>
          {onCancel && (
            <Button
              onClick={handleCancel}
              variant="outlined"
              color="inherit"
              sx={{
                minWidth: 80,
                textTransform: 'none',
                fontWeight: 500,
                borderRadius: 2,
              }}
            >
              {cancelLabel}
            </Button>
          )}
          {onConfirm && <Button {...getConfirmButtonProps()}>{confirmLabel}</Button>}
        </DialogActions>
      )}
    </Dialog>
  );
};

export default ConfirmModal;
