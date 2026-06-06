import { Drawer } from '@mui/material';
import { styled } from '@mui/material/styles';
import React from 'react';

interface DrawerComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  body?: React.ReactNode;
  footer?: React.ReactNode;
}

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: '100%',
    maxWidth: '400px',
    height: '100vh',
    boxShadow: 'none',
    padding: theme.spacing(2),
    backgroundColor: '#fff',
  },
}));

const ReusableDrawer: React.FC<DrawerComponentProps> = ({
  isOpen,
  onClose,
  title,
  body,
  footer,
}) => {
  return (
    <StyledDrawer
      anchor="right"
      open={isOpen}
      onClose={onClose}
      transitionDuration={{ enter: 400, exit: 200 }}
      ModalProps={{
        keepMounted: true,
      }}
    >
      <div className="relative h-full flex flex-col justify-between">
        <div>
          {title && <h2 className="text-lg font-semibold mb-4">{title}</h2>}
          <hr className="border-gray-300 mb-4" />
          <div>{body}</div>
        </div>

        {footer && (
          <div className="flex justify-end gap-2 mt-4 fixed bottom-4 right-4">{footer}</div>
        )}
      </div>
    </StyledDrawer>
  );
};

export default ReusableDrawer;
