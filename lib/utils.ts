export const MIN_PROPERTY_PRICE = 50;

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatPrice = (dollars: number): string => usdFormatter.format(dollars);
