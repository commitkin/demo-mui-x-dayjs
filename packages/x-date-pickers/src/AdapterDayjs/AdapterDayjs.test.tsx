import type { Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { vi, onTestFinished, beforeEach, describe, it, expect } from 'vitest';

describe('<AdapterDayjs />', () => {
  describe('Adapter timezone', () => {
    describe('Dates predating the timezone standardization', () => {
      const adapter = new AdapterDayjs();
      it('getDaysInMonth: should return the number of days in the month before 1970', () => {
        const value = adapter.setYear(
          adapter.date('2026-08-15T12:30:00', 'America/New_York') as Dayjs,
          1960,
        );

        expect(adapter.getDaysInMonth(value)).to.equal(31);
      });
    });
  });
});
