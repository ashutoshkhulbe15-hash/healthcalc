/** Return an established day only; never guess a day from a month-only marker. */
/** @param {string | undefined} value */
function contentDateISO(value) {
  if (!value) return undefined;
  let iso;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) iso=value;
  else {
    const match=value.match(/^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})$/);
    if (!match) return undefined;
    const month=["January","February","March","April","May","June","July","August","September","October","November","December"].indexOf(match[1])+1;
    iso=`${match[3]}-${String(month).padStart(2,"0")}-${match[2].padStart(2,"0")}`;
  }
  const parsed=new Date(`${iso}T00:00:00Z`);
  return !isNaN(parsed.getTime()) && parsed.toISOString().slice(0,10)===iso ? parsed.toISOString() : undefined;
}

module.exports = { contentDateISO };
