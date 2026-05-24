import React, { useEffect, useState } from 'react';
import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import userService from '../services/userService';

export default function UserDropdown({ value, onChange, label = 'Assign User', error, helperText, required }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    userService.getAll().then(setUsers).catch(() => {});
  }, []);

  return (
    <FormControl fullWidth error={error} required={required}>
      <InputLabel>{label}</InputLabel>
      <Select value={value || ''} label={label} onChange={(e) => onChange(e.target.value)}>
        <MenuItem value="">
          <em>None</em>
        </MenuItem>
        {users.map((u) => (
          <MenuItem key={u.userId} value={u.userId}>
            {u.name} ({u.email})
          </MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}
