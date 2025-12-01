function createDotGrid() {
  const container = document.querySelector(".many__dots_div");
  if (!container) return;

  const containerWidth = 143;
  const containerHeight = 105;
  const dotSize = 4;

  const dotsY = 8;
  const dotsX = 9;

  console.log(`Creating grid: ${dotsX} x ${dotsY} dots`);

  const actualSpacingX = (containerWidth - dotSize) / (dotsX - 1);
  const actualSpacingY = (containerHeight - dotSize) / (dotsY - 1);

  container.innerHTML = "";

  let totalDots = 0;
  for (let y = 0; y < dotsY; y++) {
    for (let x = 0; x < dotsX; x++) {
      const dot = document.createElement("div");
      dot.className = "dot";
      dot.style.position = "absolute";
      const leftPos = x * actualSpacingX;
      const topPos = y * actualSpacingY;
      dot.style.left = leftPos + "px";
      dot.style.top = topPos + "px";

      if (y === 0) console.log(`Row 0, dot ${x}: left=${leftPos.toFixed(1)}px`);
      container.appendChild(dot);
      totalDots++;
    }
  }
}

document.addEventListener("DOMContentLoaded", createDotGrid);
