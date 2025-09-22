/* Game flow helpers for race setup, turns, and betting */
function startLeg() {
  const normalNames = NORMAL_CAMELS.map((c) => c.name);
  const chaosChoices = CHAOS_CAMELS.map((c) => c.name);
  const chaosPick = chaosChoices[Math.floor(Math.random() * chaosChoices.length)];
  activeChaosColor = chaosPick;
  legDiceBag = [...normalNames, chaosPick];
}

function resetRace() {
  tiles = {};
  player = { points: 0, legBets: [] };
  raceOver = false;
  mode = 'oasis';
  rollHistory = [];
  activeChaosColor = null;

  camels = ALL_CAMELS.map((colorDef) => ({
    color: colorDef.name,
    hex: colorDef.hex,
    type: colorDef.type,
    direction: colorDef.direction,
    pos:
      colorDef.type === 'chaos'
        ? TRACK_LEN - (1 + Math.floor(Math.random() * 3))
        : Math.floor(Math.random() * 3),
    stack: 0,
  }));

  shuffle(camels, true);
  camels.forEach((camel, index) => {
    camel.stack = index;
  });
  updateStacksFromPositions();
  startLeg();
  updateSidebar();
}

function endLeg(force = false) {
  if (raceOver && !force) return;

  const order = getOrder();
  const rankedNormals = order.filter((camel) => camel.type === 'normal');
  const first = rankedNormals[0]?.color;
  const second = rankedNormals[1]?.color;

  let delta = 0;
  player.legBets.forEach((bet) => {
    if (bet.color === first) delta += 5;
    else if (bet.color === second) delta += 3;
    else delta -= 1;
  });

  player.points += delta;
  player.legBets = [];
  rollHistory = [];
  if (!raceOver) {
    startLeg();
  }
  updateSidebar();
}

function finishRace() {
  raceOver = true;
  endLeg(true);
}

function rollOneDie() {
  if (raceOver) return;

  if (legDiceBag.length === 1) {
    endLeg();
    return;
  }

  const idx = floor(random(legDiceBag.length));
  const color = legDiceBag.splice(idx, 1)[0];
  const steps = 1 + floor(random(3));

  const camel = camels.find((c) => c.color === color);
  const signedSteps = camel && camel.direction === -1 ? -steps : steps;

  rollHistory.unshift({ color, steps: signedSteps });
  rollHistory = rollHistory.slice(0, 12);

  moveCamel(color, signedSteps);
  if (anyCamelFinished()) finishRace();
  updateSidebar(color, signedSteps);
}

function placeLegBet(color) {
  if (raceOver) return;
  if (player.legBets.some((bet) => bet.color === color)) return;
  player.legBets.push({ color });
  updateSidebar();
}
