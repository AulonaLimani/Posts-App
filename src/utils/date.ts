import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';

dayjs.extend(localizedFormat);

export const formatDate = (date: string | Date): string => {
  return dayjs(date).format('L');
};

export const formatDateTime = (date: string | Date): string => {
  return dayjs(date).format('L LT');
};

export const formatDateLong = (date: string | Date): string => {
  return dayjs(date).format('LL');
};

export const formatDateTimeLong = (date: string | Date): string => {
  return dayjs(date).format('LL LT');
};
