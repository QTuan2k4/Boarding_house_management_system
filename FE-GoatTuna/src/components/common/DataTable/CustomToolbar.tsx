import React, { useState, useEffect } from 'react';
import {
  Typography,
  Box,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import type { CustomToolbarProps } from './DataTable.types';

const CustomToolbar: React.FC<CustomToolbarProps> = ({
  title,
  onFilterChange,
  filterDebounceTime = 500,
  actionButtons = [],
}) => {
  const [searchText, setSearchText] = useState<string>('');
  const [expanded, setExpanded] = useState<boolean>(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Debounced search effect for server-side filtering
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      onFilterChange?.(searchText.trim());
    }, filterDebounceTime);

    return () => clearTimeout(delayDebounce);
  }, [searchText, onFilterChange, filterDebounceTime]);

  // Auto focus the searchbox on expanded
  useEffect(() => {
    if (expanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [expanded]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };

  const handleClearSearch = () => {
    setSearchText('');
    setExpanded(false);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        borderBottom: '1px solid #e0e0e0',
        py: 1,
      }}
    >
      {/* Title Section */}
      <Box sx={{ flex: '0 0 auto' }}>
        {title && typeof title === 'string' ? (
          <Typography variant="h6" component="h2" fontWeight="bold" sx={{ color: 'text.primary' }}>
            {title}
          </Typography>
        ) : (
          title
        )}
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: 1.5,
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Search Container */}
        {onFilterChange && (
          <Box sx={{ position: 'relative', height: 40 }}>
            <Tooltip title="Search">
              <IconButton
                onClick={() => setExpanded(true)}
                size="small"
                sx={{
                  position: 'absolute',
                  left: 0,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  transition: 'opacity 200ms ease',
                  opacity: expanded ? 0 : 1,
                  pointerEvents: expanded ? 'none' : 'auto',
                  zIndex: 1,
                }}
              >
                <SearchIcon />
              </IconButton>
            </Tooltip>

            <TextField
              size="small"
              value={searchText}
              inputRef={inputRef}
              onBlur={() => {
                if (!searchText) setExpanded(false);
              }}
              onChange={handleSearchChange}
              placeholder="Search..."
              sx={{
                pl: expanded ? 1 : 4, // to avoid icon overlapping when collapsed
                width: expanded ? '260px' : '40px',
                transition: 'width 200ms ease, opacity 200ms ease, padding 200ms ease',
                opacity: expanded ? 1 : 0,
                pointerEvents: expanded ? 'auto' : 'none',
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
                endAdornment: searchText && (
                  <InputAdornment position="end">
                    <IconButton onClick={handleClearSearch} edge="end" size="small">
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        )}
        {actionButtons.length > 0 && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {actionButtons.map((button, index) => {
              const iconContent =
                button.icon &&
                (typeof button.icon === 'string' ? (
                  <img src={button.icon} alt="icon" style={{ width: 20, height: 20, margin: 3 }} />
                ) : (
                  button.icon
                ));

              if (!button.label) {
                return (
                  <IconButton
                    key={index}
                    onClick={button.onClick}
                    sx={{ minWidth: 40, height: 40, borderRadius: 2 }}
                  >
                    {iconContent}
                  </IconButton>
                );
              }

              return (
                <Button
                  key={index}
                  startIcon={iconContent}
                  onClick={button.onClick}
                  variant={button.variant || 'contained'}
                  sx={{
                    minHeight: 40,
                    textTransform: 'none',
                    fontWeight: 'medium',
                    borderRadius: 2,
                    '& .MuiButton-startIcon': {
                      marginRight: '4px',
                    },
                  }}
                >
                  {button.label}
                </Button>
              );
            })}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default CustomToolbar;
