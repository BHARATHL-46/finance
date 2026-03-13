export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatPercent = (value: number): string => {
  return `${value > 0 ? '+' : ''}${value}%`;
};
