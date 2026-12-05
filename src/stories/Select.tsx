import React from 'react';
import MuiSelect from '@mui/material/Select';
import type { SelectProps as MuiSelectProps } from '@mui/material/Select';

export type StaNLinkSelectProps = MuiSelectProps;

export const Select: React.FC<StaNLinkSelectProps> = (props) => {
  return <MuiSelect {...props} />;
};
