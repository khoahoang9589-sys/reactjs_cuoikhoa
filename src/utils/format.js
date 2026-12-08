import { differenceInCalendarDays, format, isValid, parse } from 'date-fns';

const DISPLAY_DATE_FORMAT = 'dd/MM/yyyy';
const INPUT_DATE_FORMAT = 'yyyy-MM-dd';
const SLASH_DATE_PATTERN = /^\d{1,2}\/\d{1,2}\/\d{4}$/;

export const parseDate = (value) => {
  if (!value) return null;
  if (value instanceof Date) return isValid(value) ? value : null;

  const text = String(value).trim();
  const date = SLASH_DATE_PATTERN.test(text)
    ? parse(text, 'd/M/yyyy', new Date())
    : new Date(text);

  return isValid(date) ? date : null;
};

export const formatDate = (value) => {
  const date = parseDate(value);
  return date ? format(date, DISPLAY_DATE_FORMAT) : value || '—';
};

export const toDateInputValue = (value) => {
  const date = parseDate(value);
  return date ? format(date, INPUT_DATE_FORMAT) : '';
};

export const formatCurrency = (value) => `${Number(value || 0).toLocaleString('en-US')} USD`;

export const countNights = (start, end) =>
  start && end ? Math.max(0, differenceInCalendarDays(end, start)) : 0;

export const parseGender = (value) => value === true || value === 'true';

export const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'U';
