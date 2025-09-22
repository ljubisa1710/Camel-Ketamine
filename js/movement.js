/* Movement and stacking rules for camel tokens */
function moveCamel(color, delta) {
  const order = getOrder();
  const camelIndex = order.findIndex((c) => c.color === color);
  if (camelIndex === -1) return;

  const currentSpace = order[camelIndex].pos;
  const spaceGroup = order.filter((c) => c.pos === currentSpace);
  const stackStart = spaceGroup.findIndex((c) => c.color === color);
  const movingStack = spaceGroup.slice(stackStart);

  const signedStep = delta;
  let destination = currentSpace + signedStep;
  const tile = tiles[destination];
  if (tile) {
    destination += tile.type;
    const placementMode = tile.type === +1 ? 'top' : 'bottom';
    placeStackAt(movingStack, destination, placementMode);
  } else {
    const placementMode = signedStep >= 0 ? 'top' : 'bottom';
    placeStackAt(movingStack, destination, placementMode);
  }

  updateStacksFromPositions();
}

function placeStackAt(stackArr, space, placement) {
  stackArr.forEach((camel, index) => {
    camel.pos = space;
    camel.stack = placement === 'bottom' ? -100 + index : 100 + index;
  });
}

function anyCamelFinished() {
  return camels.some((camel) => {
    if (camel.direction === -1) return camel.pos <= 0;
    return camel.pos >= TRACK_LEN;
  });
}

function getOrder() {
  return [...camels].sort((a, b) => {
    if (a.pos !== b.pos) return b.pos - a.pos;
    return b.stack - a.stack;
  });
}

function updateStacksFromPositions() {
  const groups = {};
  camels.forEach((camel) => {
    if (!groups[camel.pos]) groups[camel.pos] = [];
    groups[camel.pos].push(camel);
  });

  Object.values(groups).forEach((group) => {
    group.sort((a, b) => {
      if (a.stack === b.stack) return a.color.localeCompare(b.color);
      return a.stack - b.stack;
    });

    group.forEach((camel, index) => {
      camel.stack = index;
    });
  });
}
