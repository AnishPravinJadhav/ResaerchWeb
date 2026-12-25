(() => {
  const canvas = document.querySelector('.award-wireframe');
  const context = canvas.getContext('2d');
  if (!context) return;

  const columns = 41;
  const rows = 23;
  const xScreen = new Float32Array(columns * rows);
  const yScreen = new Float32Array(columns * rows);

  function strokeLines(lineCount, pointsPerLine, lineStride, pointStride) {
    context.beginPath();
    for (let line = 0; line < lineCount; line++) {
      let index = line * lineStride;
      context.moveTo(xScreen[index], yScreen[index]);
      for (let point = 1; point < pointsPerLine; point++) {
        index += pointStride;
        context.lineTo(xScreen[index], yScreen[index]);
      }
    }
    context.stroke();
  }

  function render() {
    const yaw = .18;
    const tilt = -.14;
    const sinYaw = Math.sin(yaw);
    const cosYaw = Math.cos(yaw);
    const sinTilt = Math.sin(tilt);
    const cosTilt = Math.cos(tilt);
    const originX = canvas.width / 2;
    const originY = canvas.height / 2;

    for (let column = 0; column < columns; column++) {
      const u = column * 2 / (columns - 1) - 1;
      const x = u * 1.03;
      const width = .67 * Math.pow(1 - u * u, .83);
      const twist = Math.PI / 2 + 2.45 * u + .24 * Math.sin(2.8 * u);
      const centerY = .27 * u + .17 * Math.sin(2.6 * u);
      const centerZ = .19 * Math.sin(2.7 * u);
      const vertical = width * Math.cos(twist);
      const depth = width * Math.sin(twist);
      for (let row = 0; row < rows; row++) {
        const v = row * 2 / (rows - 1) - 1;
        const y = centerY + v * vertical;
        const z = centerZ + v * depth + .11 * v * v * width;
        const across = x * cosYaw + z * sinYaw;
        const turnedDepth = -x * sinYaw + z * cosYaw;
        const up = y * cosTilt - turnedDepth * sinTilt;
        const scale = 143 / (1 - .17 * (y * sinTilt + turnedDepth * cosTilt));
        const index = column * rows + row;
        xScreen[index] = originX + across * scale;
        yScreen[index] = originY - up * scale;
      }
    }

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.lineWidth = 1;
    context.strokeStyle = 'rgba(247, 233, 255, .34)';
    strokeLines(rows, columns, 1, rows);
    context.strokeStyle = 'rgba(247, 233, 255, .26)';
    strokeLines(columns, rows, rows, 1);
  }

  render();
})();
