import {
  type DateStringInput,
  dateStringSchema,
  validDateSchema,
} from '@/lib/utils/_schemas/data-scrape.schema'

/**
 * Function that formats date string to date object
 * @param dateStr - Date string that needs to be formatted
 * @returns - Formatted date
 */
export function formatDateHaloOglasi(dateStr: DateStringInput) {
  const parsedDateString = dateStringSchema.parse(dateStr)

  // Split the date string and create date object
  const [datePart, timePart] = parsedDateString.split(' u ')
  const [day, month, year] = datePart.split('.')
  const [hours, minutes] = timePart.split(':')

  const date = new Date(
    Number.parseInt(year),
    Number.parseInt(month) - 1, // Months are 0-based
    Number.parseInt(day),
    Number.parseInt(hours),
    Number.parseInt(minutes),
  )
  const parsedDate = validDateSchema.parse(date)

  return parsedDate
}
