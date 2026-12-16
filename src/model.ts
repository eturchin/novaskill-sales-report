export const periods = [
  { month: 'Июнь', warm: 92, hot: 9 },
  { month: 'Июль', warm: 127, hot: 14 },
  { month: 'Август', warm: 176, hot: 18 },
] as const;

export const funnels = {
  warm: { label: 'Тёплые контакты', stages: [64, 18, 7] },
  hot: { label: 'Горячие заявки', stages: [82, 61, 43] },
} as const;

export const stages = [
  'Начали диалог',
  'Оформили заказ или внесли деньги',
  'Полностью оплатили за 14 дней',
] as const;

export const demandHours = 48;
export const hoursPerShift = 7;
export const daysOpen = 7;
export const regularShifts = 5;
export const alternativeShifts = 6;
export const unavailableShare = 0.15;
export const requiredInShift = Math.ceil(demandHours / hoursPerShift);
export const weeklySlots = requiredInShift * daysOpen;
export const baseStaff = Math.ceil(weeklySlots / regularShifts);
export const reserveStaff = Math.ceil(weeklySlots / (regularShifts * (1 - unavailableShare)));
export const alternativeStaff = Math.ceil(weeklySlots / alternativeShifts);
export const alternativeHourlyMinimum = Math.ceil(demandHours * daysOpen / (hoursPerShift * alternativeShifts));

export function simulateShift(managers: number) {
  const capacity = managers * hoursPerShift;
  const difference = capacity - demandHours;
  const status = capacity < demandHours ? 'shortage' : managers === requiredInShift ? 'balance' : 'reserve';

  return {
    capacity,
    difference,
    perManager: demandHours / managers,
    utilization: demandHours / capacity,
    status,
  } as const;
}
