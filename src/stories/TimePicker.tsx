import { TimePicker as MuiTimePicker } from '@mui/x-date-pickers/TimePicker';
import type { TimePickerProps as MuiTimePickerProps } from '@mui/x-date-pickers/TimePicker';

export type TimePickerProps = MuiTimePickerProps;

export const TimePicker = (props: TimePickerProps) => {
  return <MuiTimePicker {...props} />;
};
