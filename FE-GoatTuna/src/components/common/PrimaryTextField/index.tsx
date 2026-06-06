import { HTMLProps } from 'react';
import { createTheme, TextField, ThemeProvider, type TextFieldProps } from '@mui/material';
import { cn } from '@/lib/utils';

export interface PrimaryTextFieldProps extends Omit<TextFieldProps<'outlined'>, 'variant'> {
  label?: string;
  error?: boolean;
  className?: HTMLProps<HTMLElement>['className'];
}

const theme = createTheme({
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
            display: 'flex',
            flex: '1 1 0%',
            '& fieldset': {
              borderColor: '#B3B9C4',
            },
          },
          '& .MuiOutlinedInput-input': {
            padding: '10px 16px',
            height: '20px',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
          },
        },
      },
    },
  },
});

function PrimaryTextField(props: PrimaryTextFieldProps) {
  const { id, name, type, required, value, className, error, helperText, ...restProps } = props;
  return (
    <>
      <ThemeProvider theme={theme}>
        <TextField
          fullWidth
          className={cn('font-normal text-sm', className)}
          id={id}
          name={name}
          type={type}
          required={required}
          value={value}
          helperText={helperText}
          error={error}
          {...restProps}
          InputLabelProps={{ shrink: true }}
        />
      </ThemeProvider>
    </>
  );
}

export default PrimaryTextField;
