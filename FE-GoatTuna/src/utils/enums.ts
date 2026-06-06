export enum StatusType {
  Completed = 'completed',
  Cancelled = 'cancelled',
  Planned = 'planned',
  Verified = 'verified',
}

export const STATUS_INFO: Record<StatusType | string, { defaultLabel: string; className: string }> =
  {
    [StatusType.Completed]: {
      defaultLabel: 'Completed',
      className: 'bg-green-100 text-green-700',
    },
    [StatusType.Cancelled]: {
      defaultLabel: 'Cancelled',
      className: 'bg-red-100 text-red-700',
    },
    [StatusType.Planned]: {
      defaultLabel: 'Planned',
      className: 'bg-purple-100 text-purple-700',
    },
    [StatusType.Verified]: {
      defaultLabel: 'Verified',
      className: 'bg-blue-100 text-blue-700',
    },
    default: {
      defaultLabel: 'Unknown',
      className: 'bg-gray-100 text-gray-700',
    },
  };
