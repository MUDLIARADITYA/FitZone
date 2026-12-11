export function addCalendarDuration(startDate, value, unit) {
  const result = new Date(startDate);
  const amount = Number(value);
  const normalizedUnit = String(unit).toUpperCase();

  if (!Number.isFinite(amount) || amount < 1) {
    throw new Error('Duration value must be a positive number');
  }

  if (normalizedUnit === 'DAY') {
    result.setDate(result.getDate() + amount);
    return result;
  }

  if (normalizedUnit === 'MONTH') {
    const targetMonth = result.getMonth() + amount;
    const dayOfMonth = result.getDate();
    result.setDate(1);
    result.setMonth(targetMonth);
    const maxDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate();
    result.setDate(Math.min(dayOfMonth, maxDay));
    return result;
  }

  if (normalizedUnit === 'YEAR') {
    const targetYear = result.getFullYear() + amount;
    const month = result.getMonth();
    const dayOfMonth = result.getDate();
    result.setDate(1);
    result.setFullYear(targetYear, month, 1);
    const maxDay = new Date(targetYear, month + 1, 0).getDate();
    result.setDate(Math.min(dayOfMonth, maxDay));
    return result;
  }

  throw new Error(`Unsupported duration unit: ${unit}`);
}

export function getRemainingDays(endDate, now = new Date()) {
  if (!endDate) return 0;
  const diffMs = new Date(endDate).getTime() - now.getTime();
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}
