import type { PaginationModel, GridSortModel } from '@/components/common/DataTable/DataTable.types';

export interface ListPayload {
  pagination: PaginationModel;
  sortedBy: GridSortModel;
  searchedBy: string;
}

export interface ListResponse<T> {
  items: T[];
  count: number;
}
export type AddPayload<T, K extends keyof T = never> = Omit<T, K>;
export type UpdatePayload<T, K extends keyof T = never> = Partial<Omit<T, K>>;
