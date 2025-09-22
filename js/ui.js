/* DOM wiring for the sidebar controls */
function setupUI() {
  select('#rollBtn').mousePressed(rollOneDie);
  select('#nextLegBtn').mousePressed(endLeg);
  select('#restartBtn').mousePressed(resetRace);
  select('#oasisBtn').mousePressed(() => (mode = 'oasis'));
  select('#desertBtn').mousePressed(() => (mode = 'desert'));
  select('#eraseBtn').mousePressed(() => (mode = 'erase'));

  updateSidebar();
}
