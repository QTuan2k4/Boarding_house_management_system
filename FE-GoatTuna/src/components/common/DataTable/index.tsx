import { useMemo, useState } from 'react';
import { Box, IconButton, ListItemIcon, ListItemText, Menu, MenuItem } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CustomFooter from './CustomFooter.tsx';
import CustomToolbar from './CustomToolbar.tsx';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import type {
  DataTableProps,
  RowActions,
  ColumnDefine,
  SortableHeaderProps,
  PaginationModel,
} from './DataTable.types.ts';
import type { GridColDef, GridSortDirection, GridSortModel } from '@mui/x-data-grid';
import type {} from '@mui/x-data-grid/themeAugmentation';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { compareArray } from '@/utils/functions.ts';

const theme = createTheme({
  components: {
    MuiDataGrid: {
      // defaultProps: {},
      styleOverrides: {
        root: {
          '& .MuiDataGrid-scrollbarFiller--header': {
            backgroundColor: '#f1f2f4 !important',
          },
          height: '100%',
        },
        columnSeparator: {
          display: 'none',
        },
        columnHeader: {
          '& .MuiDataGrid-columnHeaderTitle': {
            fontWeight: 'bold',
          },
          backgroundColor: '#f1f2f4',
        },
        columnHeaderTitleContainerContent: {
          width: '100%',
          height: '100%',
        },
      },
    },
  },
});

const createActionsColumn = (actions: RowActions[]): GridColDef => ({
  field: 'action',
  headerName: 'Action',
  sortable: false,
  filterable: false,
  align: 'center',
  headerAlign: 'center',
  width: 70,
  renderCell: (params) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const onOpen = (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(event.currentTarget);
    };
    const onClose = () => {
      setAnchorEl(null);
    };
    return (
      <div>
        <IconButton size="small" onClick={onOpen}>
          <MoreVertIcon />
        </IconButton>
        <Menu
          slotProps={{
            paper: {
              sx: { borderRadius: 2 },
            },
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={onClose}
        >
          {actions.map((action, index) => (
            <MenuItem
              key={index}
              onClick={() => {
                action.onClick(params.row);
                onClose();
              }}
              sx={{ color: action.color ?? 'inherit' }}
            >
              {action.icon && (
                <ListItemIcon>
                  {typeof action.icon === 'string' ? (
                    <img src={action.icon} alt="icon" style={{ width: 20, height: 20 }} />
                  ) : (
                    action.icon
                  )}
                </ListItemIcon>
              )}
              <ListItemText>{action.label}</ListItemText>
            </MenuItem>
          ))}
        </Menu>
      </div>
    );
  },
});

const createColumnsWithCustomHeaders = (
  columns: GridColDef[],
  sortModel: GridSortModel,
  onSortModelChange: (model: GridSortModel) => void,
  pagination: PaginationModel,
  defaultSortModel?: GridSortModel
): GridColDef[] => {
  return columns.map((column) => {
    const newColumn: GridColDef = { ...column };

    if (newColumn.field.toLowerCase().includes('id')) {
      newColumn.headerName = '#';

      newColumn.renderCell = (params) => {
        const currentPage = pagination.page;
        const pageSize = pagination.pageSize;
        const index = params.api.getAllRowIds().indexOf(params.row.id);
        return currentPage * pageSize + index + 1;
      };
      newColumn.flex = 0.5;
      newColumn.minWidth = 50;
      newColumn.maxWidth = 70;
    }

    return {
      ...newColumn,
      sortable: false,
      renderHeader: (params) => (
        <SortableHeader
          {...params}
          defaultSortModel={defaultSortModel}
          sortModel={sortModel}
          onSortModelChange={onSortModelChange}
        />
      ),
    };
  });
};

function SortableHeader({
  field,
  colDef,
  sortModel,
  onSortModelChange,
  defaultSortModel,
}: SortableHeaderProps) {
  const currentSort = sortModel.find((item) => item.field === field);
  const sortIndex = sortModel.findIndex((item) => item.field === field);
  const columnDefine = colDef as ColumnDefine;
  const [isHovered, setIsHovered] = useState(false);

  const handleSort = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (!columnDefine.enableSort) return;
    let newSortModel: GridSortModel;

    // Remove defaultSortModel on adding new sort item
    if (defaultSortModel) {
      if (compareArray(sortModel, defaultSortModel)) {
        sortModel = [];
      }
    }

    if (currentSort) {
      if (currentSort.sort === 'asc') {
        newSortModel = sortModel.map((item) =>
          item.field === field ? { ...item, sort: 'desc' as GridSortDirection } : item
        );
      } else {
        newSortModel = sortModel.filter((item) => item.field !== field);

        // Restore defaultSortModel if no sort is applied
        if (newSortModel.length === 0 && defaultSortModel) {
          newSortModel = defaultSortModel;
        }

        setIsHovered(false);
      }
    } else {
      newSortModel = [...sortModel, { field, sort: 'asc' as GridSortDirection }];
    }
    onSortModelChange(newSortModel);
  };

  const showSortIcon = currentSort || (isHovered && columnDefine.enableSort);

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: columnDefine.enableSort ? 'pointer' : 'default',
        width: '100%',
        height: '100%',
        userSelect: 'none',
      }}
      onClick={handleSort}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Box sx={{ fontWeight: 'bold' }}>{colDef.headerName}</Box>

      {columnDefine.enableSort && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.25,
            p: '2px',
            ml: '5px',
            borderRadius: '4px',
            opacity: showSortIcon ? 1 : 0,
            transition: 'opacity 0.2s ease',
          }}
        >
          {currentSort ? (
            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
              {currentSort.sort === 'asc' ? (
                <ArrowUpwardIcon fontSize="small" sx={{ color: 'primary.main' }} />
              ) : (
                <ArrowDownwardIcon fontSize="small" sx={{ color: 'primary.main' }} />
              )}
              {sortModel.length > 1 && (
                <Box
                  sx={{
                    fontSize: '0.65rem',
                    bgcolor: 'primary.main',
                    color: 'white',
                    borderRadius: '50%',
                    width: 14,
                    height: 14,
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 'bold',
                  }}
                >
                  {sortIndex + 1}
                </Box>
              )}
            </Box>
          ) : (
            <ArrowUpwardIcon
              fontSize="small"
              sx={{
                color: '#999',
              }}
            />
          )}
        </Box>
      )}
    </Box>
  );
}

const DataTable = ({
  title,
  columns,
  rows = [],
  loading = false,
  rowCount = 0,
  toolbarActionButtons,
  rowActions = [],
  pageSizeOption,
  paginationModel = { page: 0, pageSize: 10 },
  showFooter = true,
  showToolbar = true,
  showPageJump,
  showPageSizeSelector,
  showPagination,
  onPaginationModelChange,
  onFilterChange,
  filterDebounceTime,
  sortModel = [],
  onSortModelChange,
  defaultSortModel,
}: DataTableProps) => {
  const columnsWithCustomHeaders = useMemo(() => {
    if (!onSortModelChange) return columns;
    return createColumnsWithCustomHeaders(
      columns,
      sortModel,
      onSortModelChange,
      paginationModel,
      defaultSortModel
    );
  }, [columns, sortModel, onSortModelChange]);

  const columnsWithActions = useMemo(() => {
    if (rowActions.length > 0) {
      const actionsColumn = createActionsColumn(rowActions);
      return [...columnsWithCustomHeaders, actionsColumn];
    }
    return columnsWithCustomHeaders;
  }, [columnsWithCustomHeaders, rowActions]);

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          display: 'flex',
          height: '100%',
          gap: 2,
          flexDirection: 'column',
          flex: 1,
        }}
      >
        {showToolbar && (
          <CustomToolbar
            title={title}
            actionButtons={toolbarActionButtons}
            onFilterChange={onFilterChange}
            filterDebounceTime={filterDebounceTime}
          />
        )}
        <DataGrid
          hideFooter
          loading={loading}
          disableColumnMenu
          filterMode="server"
          paginationMode="server"
          sortingMode="server"
          rows={rows}
          rowCount={rowCount}
          columns={columnsWithActions}
        />
        {showFooter && (
          <CustomFooter
            loading={loading}
            pageSizeOption={pageSizeOption}
            onPaginationModelChange={onPaginationModelChange}
            paginationModel={paginationModel}
            rowCount={rowCount}
            showPageJump={showPageJump}
            showPageSizeSelector={showPageSizeSelector}
            showPagination={showPagination}
          />
        )}
      </Box>
    </ThemeProvider>
  );
};

export default DataTable;
