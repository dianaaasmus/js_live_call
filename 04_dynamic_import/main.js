// main.js
// import() ist eine Funktion und gibt ein Promise zurück.
// Vorteil: Code wird erst geladen, wenn er gebraucht wird.
// Geht übrigens auch in einem klassischen Script ohne type="module".

document.getElementById("calc").addEventListener("click", async () => {
  // Named Export per Destructuring holen
  const { add } = await import("./math.js");
  console.log("add(2, 3) =", add(2, 3));

  // Default Export steckt unter "default"
  const { default: mult } = await import("./math.js");
  console.log("mult(2, 3) =", mult(2, 3));
});
