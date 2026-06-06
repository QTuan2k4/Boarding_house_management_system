import { styled } from '@mui/material/styles';
import Switch, { SwitchProps } from '@mui/material/Switch';

interface CustomSwitchProps extends SwitchProps {
  activeColor?: string;
  inactiveColor?: string;
  activeThumbColor?: string;
  inactiveThumbColor?: string;
  borderColor?: string;
}

const CustomSwitch = styled(Switch, {
  shouldForwardProp: (prop) =>
    ![
      'activeColor',
      'inactiveColor',
      'activeThumbColor',
      'inactiveThumbColor',
      'borderColor',
    ].includes(prop as string),
})<CustomSwitchProps>(
  ({
    theme,
    activeColor = '#10B981',
    inactiveColor = '#E5E7EB',
    activeThumbColor = '#fff',
    inactiveThumbColor = '#6B7280',
    borderColor = '#6B7280',
  }) => ({
    width: 44,
    height: 24,
    padding: 0,
    '& .MuiSwitch-switchBase': {
      padding: 2,
      color: inactiveThumbColor,
      '&.Mui-checked': {
        transform: 'translateX(20px)',
        color: activeThumbColor,
        '& + .MuiSwitch-track': {
          backgroundColor: activeColor,
          opacity: 1,
          border: 'none',
        },
      },
    },
    '& .MuiSwitch-thumb': {
      boxSizing: 'border-box',
      width: 20,
      height: 20,
      boxShadow: 'none',
    },
    '& .MuiSwitch-track': {
      borderRadius: 12,
      backgroundColor: inactiveColor,
      opacity: 1,
      border: `2px solid ${borderColor}`,
      boxSizing: 'border-box',
      transition: theme.transitions.create(['background-color', 'border']),
    },
  })
);

export default CustomSwitch;
