import { Box, MenuItem, Select, SelectChangeEvent, InputBase } from '@mui/material';
import { countryOptions } from '@/utils/constants';
import PrimaryLabel from '../PrimaryLabel';
import React, { InputHTMLAttributes } from 'react';

interface PhoneFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  mobileNumber: string;
  onChangeMobileNumber: (val: string) => void;
  dialCode: string;
  onChangeDialCode: (val: string) => void;
  countryCode: string;
  onChangeCountryCode: (val: string) => void;
  label?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  containerClassName?: string;
}

export default function MobileField({
  mobileNumber,
  onChangeMobileNumber,
  onChangeDialCode,
  countryCode,
  onChangeCountryCode,
  label = 'Phone number',
  required = false,
  error = false,
  helperText,
  containerClassName,
  ...rest
}: PhoneFieldProps) {
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChangeMobileNumber(e.target.value);
  };

  const handleCountryChange = (e: SelectChangeEvent<string>) => {
    const selectedCode = e.target.value;
    const selectedCountry = countryOptions.find((c) => c.code === selectedCode);

    if (selectedCountry) {
      onChangeDialCode(selectedCountry.dial);
      onChangeCountryCode(selectedCode);
    }
  };

  return (
    <Box className={containerClassName}>
      <PrimaryLabel label={label} required={required} />

      <Box
        display="flex"
        alignItems="center"
        mt={0.5}
        sx={{
          border: '1px solid #d0d5dd',
          borderRadius: '8px',
          px: 1,
          py: 1,
          backgroundColor: '#fff',
        }}
      >
        <Select
          value={countryCode}
          onChange={handleCountryChange}
          variant="standard"
          input={<InputBase />}
          sx={{
            minWidth: 90,
            '& .MuiSelect-select': {
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              p: 0,
            },
          }}
          renderValue={(selected) => {
            const country = countryOptions.find((c) => c.code === selected);
            return (
              <Box display="flex" alignItems="center">
                <img
                  src={country?.flag}
                  alt={country?.name}
                  style={{
                    borderRadius: '50%',
                    width: 20,
                    height: 20,
                    objectFit: 'cover',
                    marginRight: 6,
                  }}
                />
                ({country?.dial})
              </Box>
            );
          }}
        >
          {countryOptions.map((option) => (
            <MenuItem key={option.code} value={option.code}>
              <Box display="flex" alignItems="center">
                <img
                  src={option.flag}
                  alt={option.name}
                  style={{
                    borderRadius: '50%',
                    width: 20,
                    height: 20,
                    objectFit: 'cover',
                    marginRight: 6,
                  }}
                />
                {option.name} ({option.dial})
              </Box>
            </MenuItem>
          ))}
        </Select>

        <Box mx={1} color="#D0D5DD">
          |
        </Box>

        <input
          {...rest}
          id="phone"
          value={mobileNumber}
          onChange={handlePhoneChange}
          placeholder="Input phone number"
          required={required}
          inputMode="tel"
          style={{
            border: 'none',
            outline: 'none',
            flex: 1,
            fontSize: 14,
            color: '#344054',
            fontFamily: 'inherit',
          }}
        />
      </Box>

      {helperText && (
        <Box mt={0.5} fontSize={12} color={error ? 'error.main' : 'text.secondary'}>
          {helperText}
        </Box>
      )}
    </Box>
  );
}
