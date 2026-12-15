// main.js
// Der Startpunkt. Nur diese Datei steht in index.html.

// 1) Default + Named in einer Zeile (Default ohne {}, Named mit {})
import mult, { add } from "./math.js";

// 2) Alles auf einmal als Objekt
import * as math from "./math.js";

// 3) Beim Import umbenennen
import { add as plus } from "./math.js";

// 4) Nur ausführen, nichts holen
import "./setup.js";

console.log("mult(3, 4)          =", mult(3, 4));
console.log("add(3, 4)           =", add(3, 4));
console.log("math.sub(10, 4)     =", math.sub(10, 4));
console.log("math.default(2, 5)  =", math.default(2, 5)); // Default steckt unter "default"
console.log("plus(1, 1)          =", plus(1, 1));
