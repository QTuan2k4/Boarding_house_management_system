import { useState } from 'react';

interface UseModalReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}
export const useModal = (onClose?: () => void): UseModalReturn => {
  const [isOpen, setIsOpen] = useState(false);
  const open = () => setIsOpen(true);
  const close = () => {
    setIsOpen(false);
    onClose?.();
  };
  const toggle = () =>
    setIsOpen((prev) => {
      const next = !prev;
      if (!next) onClose?.();
      return next;
    });
  return { isOpen, open, close, toggle };
};
