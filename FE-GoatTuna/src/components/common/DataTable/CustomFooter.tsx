import React, { useEffect, useState } from 'react';
import {
  Box,
  MenuItem,
  Pagination,
  Select,
  SelectChangeEvent,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import type { CustomFooterProps } from './DataTable.types';
import { getPageCount } from '@/utils/functions';
const CustomFooter: React.FC<CustomFooterProps> = ({
  paginationModel = { page: 0, pageSize: 10 },
  pageSizeOption = [10, 30, 45],
  rowCount = 0,
  onPaginationModelChange,
  showPageJump = true,
  showPageSizeSelector = true,
  showPagination = true,
  loading = false,
}) => {
  const [pageCount, setPageCount] = useState(getPageCount(rowCount, paginationModel.pageSize));
  const [jumpInput, setJumpInput] = useState<string>('1');

  useEffect(() => {
    setPageCount(getPageCount(rowCount, paginationModel.pageSize));
    setJumpInput('1');
  }, [rowCount, paginationModel.pageSize]);

  const onPageSizeSelectionChange = (event: SelectChangeEvent<number>) => {
    const newPageSize = event.target.value as number;
    onPaginationModelChange?.({
      page: 0,
      pageSize: newPageSize,
    });
  };

  const onJumpInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    let replacedValue = event.target.value?.replace('.', '');
    if (isNaN(Number(replacedValue))) {
      return;
    }
    setJumpInput(replacedValue);
  };

  const onJumpInputBlur = () => {
    let newPage = Number(jumpInput) - 1;
    if (newPage < 0) {
      newPage = 0;
      setJumpInput('1');
    } else if (newPage >= pageCount) {
      newPage = pageCount - 1;
      setJumpInput(String(pageCount));
    }
    onPaginationModelChange?.({
      ...paginationModel,
      page: newPage,
    });
  };
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        color: 'text.primary',
      }}
    >
      {showPageSizeSelector && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography sx={{ mr: 1 }}>Items per page</Typography>
          <Select
            sx={{ width: 80 }}
            size="small"
            onChange={onPageSizeSelectionChange}
            value={paginationModel.pageSize}
          >
            {pageSizeOption.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </Box>
      )}
      {showPagination && (
        <Box>
          <Stack spacing={2}>
            <Pagination
              disabled={loading}
              count={pageCount}
              variant="outlined"
              shape="rounded"
              onChange={(_, value) => {
                onPaginationModelChange?.({
                  ...paginationModel,
                  page: value - 1,
                });
              }}
              page={paginationModel.page + 1}
            />
          </Stack>
        </Box>
      )}
      {showPageJump && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography>Jump to</Typography>
          <TextField
            sx={{ width: 80 }}
            size="small"
            value={jumpInput}
            onChange={onJumpInputChange}
            onBlur={onJumpInputBlur}
          />
        </Box>
      )}
    </Box>
  );
};
export default CustomFooter;
