export function toSeconds(value) {
  const match = /^([0-9]{2}):([0-5][0-9]):([0-5][0-9])$/.exec(value);

  if (!match || match[0] !== value) {
    throw new RangeError("Введите длительность в формате ЧЧ:ММ:СС, где минуты и секунды от 00 до 59.");
  }

  const [hours, minutes, seconds] = match.slice(1).map(Number);
  return hours * 3600 + minutes * 60 + seconds;
}
