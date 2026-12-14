import { isEmpty } from "./isEmpty"

type ConvertToLocaleParams = {
  amount: number
  currency_code: string
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  locale?: string
}

export const convertToLocale = ({
  amount,
  currency_code,
  minimumFractionDigits,
  maximumFractionDigits,
  locale = "en-IN",
}: ConvertToLocaleParams) => {
  // Whole-rupee prices read as "Rs 1,299" rather than "Rs 1,299.00"
  const wholeAmount =
    Number.isInteger(amount) &&
    minimumFractionDigits === undefined &&
    maximumFractionDigits === undefined
  return currency_code && !isEmpty(currency_code)
    ? new Intl.NumberFormat(locale, {
        style: "currency",
        currency: currency_code,
        minimumFractionDigits:
          minimumFractionDigits ?? (wholeAmount ? 0 : undefined),
        maximumFractionDigits:
          maximumFractionDigits ?? (wholeAmount ? 0 : undefined),
      }).format(amount)
    : amount.toString()
}
