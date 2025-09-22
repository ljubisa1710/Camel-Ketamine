/* p5 lifecycle hooks and mouse interactions */
function setup() {
  const canvas = createCanvas(1200, 520);
  canvas.parent('sketch');
  resetRace();
  setupUI();
}

function windowResized() {
  // Canvas is intentionally fixed-size for this prototype.
}

function draw() {
  background('#0b1130');
  drawBoard();
  drawTiles();
  drawCamels();
}

function mousePressed() {
  if (mouseX < 20 || mouseY < 20) return;
  const idx = pickSpaceAt(mouseX, mouseY);
  if (idx == null) return;
  if (idx <= 0 || idx >= TRACK_LEN) return;

  if (mode === 'erase') {
    delete tiles[idx];
  } else {
    tiles[idx] = { type: mode === 'oasis' ? +1 : -1, owner: 'player' };
  }
}
