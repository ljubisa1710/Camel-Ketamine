/* Sidebar rendering helpers for scoreboards and toast messages */
function updateSidebar(lastColor = null, steps = null) {
  select('#diceLeft').html(legDiceBag.length - 1);  
  const order = getOrder();
  const leader = order.find((camel) => camel.type === 'normal');
  select('#leader').html(leader ? capitalize(leader.color) : '—');
  select('#points').html(player.points);

  renderBetButtons();

  const betsDiv = select('#bets');
  betsDiv.html('');
  if (player.legBets.length === 0) {
    betsDiv.elt.innerHTML =
      '<div class="tiny">No bets yet. Pick a camel above to place one.</div>';
  } else {
    player.legBets.forEach((bet, idx) => {
      const el = createDiv(
        `<div class="bet">Bet ${idx + 1}: <span>${capitalize(
          bet.color
        )}</span></div>`
      );
      el.parent(betsDiv);
    });
  }

  const standings = select('#standings');
  standings.html('');
  order
    .filter((camel) => camel.type === 'normal')
    .forEach((camel, idx) => {
      const cls = idx === 0 ? 'winner' : idx === 1 ? 'lead' : '';
      const el = createDiv(
        `<div class="bet ${cls}">${idx + 1}. <span>${capitalize(
          camel.color
        )}</span> — space ${camel.pos} ${idx === 0 ? '🏁' : ''}</div>`
      );
      el.parent(standings);
    });

  renderRollHistory();

  if (lastColor != null && steps != null) {
    const formattedSteps = steps > 0 ? `+${steps}` : `${steps}`;
    const toast = createDiv(
      `<div class="badge">Rolled <b>${capitalize(lastColor)}</b> ${formattedSteps}</div>`
    );
    toast.parent('sketch');
    toast.style('position', 'absolute');
    toast.style('right', '24px');
    toast.style('top', '24px');
    setTimeout(() => toast.remove(), 1200);
  }

  if (raceOver && order.length) {
    const winner = order[0].color;
    const banner = createDiv(
      `<div class="badge" style="background:#13301f;border-color:#2e7d32">Race over! Winner: <b>${capitalize(
        winner
      )}</b></div>`
    );
    banner.parent('sketch');
    banner.style('position', 'absolute');
    banner.style('left', '24px');
    banner.style('top', '24px');
    setTimeout(() => banner.remove(), 2000);
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function renderRollHistory() {
  const container = select('#rollLog');
  if (!container) return;

  container.html('');

  if (rollHistory.length === 0) {
    const empty = createDiv(
      '<div class="tiny">No rolls yet. Roll to see results here.</div>'
    );
    empty.parent(container);
    return;
  }

  rollHistory.forEach((entry) => {
    const colorDef = ALL_CAMELS.find((c) => c.name === entry.color);
    const colorHex = colorDef ? colorDef.hex : '#ffffff';
    const formattedSteps = entry.steps > 0 ? `+${entry.steps}` : `${entry.steps}`;
    const row = createDiv(
      `<div class="roll-entry"><span class="roll-dot" style="background:${colorHex}"></span><span class="roll-color">${capitalize(
        entry.color
      )}</span><span class="roll-steps">${formattedSteps}</span></div>`
    );
    row.parent(container);
  });
}

function renderBetButtons() {
  const container = select('#betButtons');
  if (!container) return;

  container.html('');

  NORMAL_CAMELS.forEach((colorDef) => {
    const hasBet = player.legBets.some((bet) => bet.color === colorDef.name);
    const btn = createButton('');
    btn.parent(container);
    btn.html(
      `<span class="roll-dot" style="background:${colorDef.hex}"></span><span class="bet-label">${capitalize(
        colorDef.name
      )}</span>`
    );
    if (hasBet || raceOver) {
      btn.attribute('disabled', 'true');
    } else {
      btn.removeAttribute('disabled');
      btn.mousePressed(() => placeLegBet(colorDef.name));
    }
  });
}
