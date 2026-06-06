import React from 'react';
import { StatusType, STATUS_INFO } from '@/utils/enums';

interface StatusInlineAlertProps {
  status: {
    type: StatusType | string;
    label?: string;
  };
}

const StatusInlineAlert: React.FC<StatusInlineAlertProps> = ({ status }) => {
  const { type, label } = status;
  const info = STATUS_INFO[type] || STATUS_INFO.default;
  const displayLabel = label?.trim() ? label : info.defaultLabel;

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-normal tracking-wide ${info.className}`}
    >
      {displayLabel}
    </span>
  );
};

export default StatusInlineAlert;
