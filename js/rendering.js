/* Rendering helpers for the board, tiles, and camels */
function drawBoard() {
  const rows = 2;
  const cols = TRACK_LEN;
  const minHorizontalMargin = 40;
  const minVerticalMargin = 64;
  const preferredCellW = 68;
  const preferredCellH = 160;

  const maxBoardW = width - minHorizontalMargin * 2;
  const maxBoardH = height - minVerticalMargin * 2;
  const preferredBoardW = cols * preferredCellW;
  const preferredBoardH = rows * preferredCellH;

  boardW = Math.min(preferredBoardW, maxBoardW);
  boardH = Math.min(preferredBoardH, maxBoardH);
  cellW = boardW / cols;
  cellH = boardH / rows;
  startX = (width - boardW) / 2;
  startY = (height - boardH) / 2;
  margin = Math.min(startX, startY);

  noStroke();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * cellW;
      const y = startY + r * cellH;
      fill(r % 2 ? '#0f1540' : '#0d1335');
      rect(x + 3, y + 3, cellW - 6, cellH - 6, 10);

      if (r === 0) {
        fill('#5b6aa8');
        textAlign(CENTER, TOP);
        textSize(10);
        text(c + 1, x + cellW / 2, y + 4);
      }
    }
  }

  stroke('#6473b8');
  noFill();
  strokeWeight(2);
  rect(startX + 2, startY + 2, cellW - 4, cellH * 2 - 4, 10);
  noStroke();
  fill('#94a3b8');
  textAlign(CENTER, BOTTOM);
  textSize(12);
  text('START', startX + cellW / 2, startY + cellH * 2 - 8);

  const finishX = startX + (TRACK_LEN - 1) * cellW;
  stroke('#94a3b8');
  strokeWeight(3);
  line(finishX + cellW, startY, finishX + cellW, startY + cellH * 2);
  noStroke();
  fill('#94a3b8');
  textAlign(LEFT, TOP);
  textSize(12);
  text('FINISH', finishX + 8, startY + cellH - 6);
}

function drawTiles() {
  Object.keys(tiles).forEach((key) => {
    const index = int(key);
    const { x, y } = spaceCenter(index);
    const tile = tiles[key];

    push();
    rectMode(CENTER);
    stroke('#0b102b');
    strokeWeight(2);
    fill(tile.type > 0 ? '#10b981' : '#f43f5e');
    rect(x, y + cellH * 0.75, 24, 24, 6);
    noStroke();
    fill('#0b102b');
    textAlign(CENTER, CENTER);
    textSize(14);
    text(tile.type > 0 ? '+1' : '-1', x, y + cellH * 0.75);
    pop();
  });
}

function drawCamels() {
  const groups = {};
  camels.forEach((camel) => {
    if (!groups[camel.pos]) groups[camel.pos] = [];
    groups[camel.pos].push(camel);
  });

  Object.keys(groups).forEach((key) => {
    const stack = groups[key].sort((a, b) => a.stack - b.stack);
    const { x, y } = spaceCenter(int(key));
    stack.forEach((camel, index) => {
      const ty = (y - index * 25) + 50; // slight nudge down
      drawCamelToken(x, ty, camel.hex, camel.color);
    });
  });
}

function drawCamelToken(x, y, color, label) {
  push();
  rectMode(CENTER);
  stroke('#0b102b');
  strokeWeight(2);
  fill(color);
  rect(x, y, 50, 30, 8);
  noStroke();
  fill('#0b102b');
  textAlign(CENTER, CENTER);
  textSize(12);
  text(label.charAt(0).toUpperCase(), x, y);
  pop();
}

function spaceCenter(idx) {
  const clamped = Math.max(0, Math.min(idx, TRACK_LEN - 0.2));
  const x = startX + clamped * cellW + cellW / 2;
  const y = startY + cellH / 2;
  return { x, y };
}

function pickSpaceAt(mx, my) {
  const rowTop = startY;
  const rowBottom = startY + cellH;
  if (my < rowTop || my > rowBottom) return null;
  const col = floor((mx - startX) / cellW);
  if (col < 0 || col >= TRACK_LEN) return null;
  return col;
}
