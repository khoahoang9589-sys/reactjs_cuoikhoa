import { startOfDay } from 'date-fns';
import { parseDate } from './format';

export const toBookingIntervals = (bookings) =>
  bookings
    .map((booking) => ({
      start: parseDate(booking.ngayDen),
      end: parseDate(booking.ngayDi),
    }))
    .filter(({ start, end }) => start && end)
    .map(({ start, end }) => ({ start: startOfDay(start), end: startOfDay(end) }));

export const hasOverlap = (start, end, intervals) =>
  intervals.some((interval) => start < interval.end && end > interval.start);
