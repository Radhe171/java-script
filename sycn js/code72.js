function growBoxes(selector = '.box', amount = 10) {
  const boxes = document.querySelectorAll(selector);

  // Read phase: computed width follows each element's box-sizing
  const updates = Array.from(boxes, box => ({
    box,
    width: parseFloat(getComputedStyle(box).width),
  }));

  // Write phase
  for (const { box, width } of updates) {
    if (Number.isFinite(width)) {
      box.style.width = `${width + amount}px`;
    }
  }
}

growBoxes();