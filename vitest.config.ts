import { fileURLToPath } from 'node:url';

export default {
  resolve: {
    alias: {
      '@mui/x-date-pickers/AdapterDayjs': fileURLToPath(
        new URL('./packages/x-date-pickers/src/AdapterDayjs/index.ts', import.meta.url),
      ),
    },
  },
  test: { setupFiles: ['./setup.ts'] },
};
