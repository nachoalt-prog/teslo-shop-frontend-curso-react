export const currencyFormatter = (value: number) => {
  return value.toLocaleString('es-ES', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 2
  })
}