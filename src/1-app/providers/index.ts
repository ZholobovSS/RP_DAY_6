import { compose } from '@/6-shared/lib/compose';
import { withTheme } from './MUI';
import { withToastify } from './Toastify';
import { withReactDayPicker } from './ReactDayPicker';
import { withTanStackQuery } from './TanStackQuery';

export const withProviders = compose(withTheme, withToastify, withTanStackQuery, withReactDayPicker);
