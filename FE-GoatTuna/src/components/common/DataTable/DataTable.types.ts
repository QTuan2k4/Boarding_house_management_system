import type {
  GridColDef,
  GridSortModel,
  GridRowsProp,
  GridValidRowModel,
  GridColumnHeaderParams,
} from '@mui/x-data-grid';

export type ColumnDefine<R extends GridValidRowModel = any> = Omit<GridColDef<R>, 'sortable'> & {
  // Replace Mui build-in sort with Customized header sort
  enableSort?: boolean;
};

export type { GridSortModel };

interface Action {
  label: string;
  icon?: React.ReactNode | string;
  onClick: (...args: any[]) => void;
}

export interface RowActions extends Action {
  onClick: (row: any) => void;
  color?: string;
}

export interface ToolbarAction extends Action {
  variant?: 'contained' | 'outlined' | 'text';
}

// Props for the DataTable component
export interface DataTableProps {
  title?: string | React.ReactNode;
  loading?: boolean;
  columns: ColumnDefine[];
  rows: GridRowsProp;
  rowCount?: number;
  rowActions?: RowActions[]; // For action dropdown per row

  showToolbar?: boolean;
  showFooter?: boolean;
  showPageSizeSelector?: boolean;
  showPagination?: boolean;
  showPageJump?: boolean;

  toolbarActionButtons?: ToolbarAction[];

  // Server-side pagination
  paginationModel?: PaginationModel;
  onPaginationModelChange?: (model: PaginationModel) => void;
  pageSizeOption?: number[];

  // Server-side sorting
  sortModel?: GridSortModel;
  onSortModelChange?: (model: GridSortModel) => void;
  defaultSortModel?: GridSortModel;

  // Server-side filter
  filterDebounceTime?: number;
  onFilterChange?: (filterValue: string) => void;
}

// Pagination model
export interface PaginationModel {
  page: number;
  pageSize: number;
}

// Props for a custom toolbar
export interface CustomToolbarProps {
  title?: string | React.ReactNode;
  onFilterChange?: (filterValue: string) => void;
  filterDebounceTime?: number;
  actionButtons?: ToolbarAction[];
}

// Props for a custom footer
export interface CustomFooterProps {
  loading?: boolean;
  paginationModel?: PaginationModel;
  pageSizeOption?: number[];
  rowCount?: number;
  onPaginationModelChange?: (model: PaginationModel) => void;

  showPageSizeSelector?: boolean;
  showPagination?: boolean;
  showPageJump?: boolean;
}

export interface SortableHeaderProps extends GridColumnHeaderParams {
  sortModel: GridSortModel;
  onSortModelChange: (model: GridSortModel) => void;
  defaultSortModel?: GridSortModel;
}
