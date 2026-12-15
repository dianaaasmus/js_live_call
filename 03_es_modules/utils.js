// utils.js
// Re-Export: reicht Exporte aus anderen Dateien weiter.
// So kann main.js vieles aus EINER Datei holen ("Sammel-Datei").

export { add } from "./math.js";

export const shout = (text) => text.toUpperCase() + "!";
