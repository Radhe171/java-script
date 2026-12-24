 const boxes = document.querySelectorAll('.box');

    // All reads first
    const widths = [...boxes].map(box => box.offsetWidth);

    // Then all writes
    boxes.forEach((box, i) => {
      box.style.width = widths[i] + 10 + 'px';
    });