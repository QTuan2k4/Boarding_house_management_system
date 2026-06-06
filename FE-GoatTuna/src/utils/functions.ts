import type { PaginationModel } from '@/components/common/DataTable/DataTable.types';

export const getPageCount = (rowCount: number, pageSize: number): number => {
  return Math.ceil(rowCount / pageSize);
};

export const resetToFirstPage = (paginationModel: PaginationModel): PaginationModel => {
  return { ...paginationModel, page: 0 };
};

export const capitalize = (text: string) =>
  text.toLowerCase().replace(/^\w/, (c) => c.toUpperCase());

export const clearAuthData = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  localStorage.removeItem('account');
  localStorage.removeItem('user');
  window.location.href = '/login';
};
export const compareArray = (a: readonly any[], b: readonly any[]) => {
  return JSON.stringify(a) === JSON.stringify(b);
};


export const toTitleCase = (text: string) => {
  if (!text) return;
  return text
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};
