// main.js
// Statt eines relativen Pfads steht hier eine komplette URL.
// esm.sh liefert npm-Pakete als ES Module aus.
// Tipp: Version immer festlegen (@1.9.3), sonst ändert sich der Code irgendwann ungefragt.

import confetti from "https://esm.sh/canvas-confetti@1.9.3";

document.getElementById("party").addEventListener("click", () => {
  confetti({ particleCount: 150, spread: 80 });
});
