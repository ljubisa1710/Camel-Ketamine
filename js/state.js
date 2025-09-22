/* Mutable runtime state shared across modules */
let camels = [];
let legDiceBag = [];
let tiles = {};
let player = { points: 0, legBets: [] };
let mode = 'oasis';
let raceOver = false;
let rollHistory = [];
let activeChaosColor = null;

// Layout metrics computed while drawing the board
let cellW = 0;
let cellH = 0;
let boardW = 0;
let boardH = 0;
let margin = 0;
let startX = 0;
let startY = 0;
