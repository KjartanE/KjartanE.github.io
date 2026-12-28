// Reads the recipe that's in a link, the way src/recipes/link.ts in the app writes it. A test in the app checks that they still agree.

const SIGNS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

/** Each sign stands for six bits, apart from the last two, which stand for the five bits 11110 and 11111. */
function toBytes(signs) {
  const bytes = [];
  let bits = 0;
  let count = 0;
  for (const sign of signs) {
    const value = SIGNS.indexOf(sign);
    if (value < 0) throw new Error('Not a recipe');
    bits = value < 60 ? (bits << 6) | value : (bits << 5) | (value - 30);
    count += value < 60 ? 6 : 5;
    if (count < 8) continue;
    count -= 8;
    bytes.push(bits >> count);
    bits &= (1 << count) - 1;
  }
  return Uint8Array.from(bytes);
}

/** No recipe is anywhere near this, but something that was made to fill up a phone could be. */
const MOST_SIGNS = 20_000;

const list = (value) => (Array.isArray(value) ? value : []);
const text = (value) => (typeof value === 'string' ? value.trim() : '');

/** What to show of a recipe. Throws when something is missing in the link, or when it's from a newer version of the app. */
export async function read(content) {
  if (content[0] !== '1' || content.length > MOST_SIGNS) throw new Error('Not a recipe that this page knows');
  const data = new Blob([toBytes(content.slice(1))]).stream().pipeThrough(new DecompressionStream('deflate'));
  const [title, servings, lines, steps, notes, source, time] = JSON.parse(await new Response(data).text());
  return {
    title: text(title),
    servings: Number(servings) || 0,
    /** In minutes. */
    time: Math.round((Number(time) || 0) / 60),
    lines: list(lines).map((line) => {
      if (!Array.isArray(line)) return { heading: text(line) };
      const [name, note, amount, unit, , shown] = line;
      // When a number and a unit side by side wouldn't be right, the app says how to show them.
      return { name: text(name), note: text(note), amount: text(shown) || [Number(amount) || '', text(unit)].filter(Boolean).join(' ') };
    }),
    steps: list(steps).map((step) => text(list(step)[0])),
    notes: text(notes),
    source: /^https?:\/\//.test(text(source)) ? text(source) : '',
  };
}
