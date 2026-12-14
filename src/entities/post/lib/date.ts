const LONG = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' });
const DAY = new Intl.DateTimeFormat('fr-FR', { day: 'numeric' });
const MONTH_YEAR = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' });

export const longDate = (date: Date): string => LONG.format(date);

export const dateParts = (date: Date): { day: string; monthYear: string } => ({
  day: DAY.format(date),
  monthYear: MONTH_YEAR.format(date),
});
