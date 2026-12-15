// math.js
// Ein Modul darf beliebig viele Named Exports haben, aber nur EINEN Default Export.

export const add = (a, b) => a + b; // named
export const sub = (a, b) => a - b; // named

export default function mult(a, b) {
  // default
  return a * b;
}

// Nicht exportiert -> von außen unsichtbar (eigener Modul-Scope).
const secret = 42;
