/** December 1 through March 31 in the visitor's local calendar. */
export function isElNinoSeason(date = new Date()): boolean {
  const month = date.getMonth()
  return month === 11 || month <= 2
}
