const assert = require("assert");
const { LADDERS, SNAKES, rollSecureDice, applyMove } = require("../utils/gameEngine");

function testSimulation001() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_1", position: 7 },
      { name: "SimPlayerB_1", position: 10 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation002() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_2", position: 14 },
      { name: "SimPlayerB_2", position: 17 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation003() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_3", position: 21 },
      { name: "SimPlayerB_3", position: 24 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation004() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_4", position: 28 },
      { name: "SimPlayerB_4", position: 31 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation005() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_5", position: 35 },
      { name: "SimPlayerB_5", position: 38 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation006() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_6", position: 42 },
      { name: "SimPlayerB_6", position: 45 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation007() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_7", position: 49 },
      { name: "SimPlayerB_7", position: 52 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation008() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_8", position: 56 },
      { name: "SimPlayerB_8", position: 59 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation009() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_9", position: 63 },
      { name: "SimPlayerB_9", position: 66 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation010() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_10", position: 70 },
      { name: "SimPlayerB_10", position: 73 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation011() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_11", position: 77 },
      { name: "SimPlayerB_11", position: 80 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation012() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_12", position: 84 },
      { name: "SimPlayerB_12", position: 87 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation013() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_13", position: 91 },
      { name: "SimPlayerB_13", position: 94 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation014() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_14", position: 3 },
      { name: "SimPlayerB_14", position: 6 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation015() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_15", position: 10 },
      { name: "SimPlayerB_15", position: 13 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation016() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_16", position: 17 },
      { name: "SimPlayerB_16", position: 20 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation017() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_17", position: 24 },
      { name: "SimPlayerB_17", position: 27 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation018() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_18", position: 31 },
      { name: "SimPlayerB_18", position: 34 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation019() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_19", position: 38 },
      { name: "SimPlayerB_19", position: 41 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation020() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_20", position: 45 },
      { name: "SimPlayerB_20", position: 48 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation021() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_21", position: 52 },
      { name: "SimPlayerB_21", position: 55 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation022() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_22", position: 59 },
      { name: "SimPlayerB_22", position: 62 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation023() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_23", position: 66 },
      { name: "SimPlayerB_23", position: 69 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation024() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_24", position: 73 },
      { name: "SimPlayerB_24", position: 76 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation025() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_25", position: 80 },
      { name: "SimPlayerB_25", position: 83 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation026() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_26", position: 87 },
      { name: "SimPlayerB_26", position: 90 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation027() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_27", position: 94 },
      { name: "SimPlayerB_27", position: 2 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation028() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_28", position: 6 },
      { name: "SimPlayerB_28", position: 9 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation029() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_29", position: 13 },
      { name: "SimPlayerB_29", position: 16 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation030() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_30", position: 20 },
      { name: "SimPlayerB_30", position: 23 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation031() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_31", position: 27 },
      { name: "SimPlayerB_31", position: 30 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation032() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_32", position: 34 },
      { name: "SimPlayerB_32", position: 37 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation033() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_33", position: 41 },
      { name: "SimPlayerB_33", position: 44 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation034() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_34", position: 48 },
      { name: "SimPlayerB_34", position: 51 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation035() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_35", position: 55 },
      { name: "SimPlayerB_35", position: 58 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation036() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_36", position: 62 },
      { name: "SimPlayerB_36", position: 65 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation037() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_37", position: 69 },
      { name: "SimPlayerB_37", position: 72 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation038() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_38", position: 76 },
      { name: "SimPlayerB_38", position: 79 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation039() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_39", position: 83 },
      { name: "SimPlayerB_39", position: 86 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation040() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_40", position: 90 },
      { name: "SimPlayerB_40", position: 93 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation041() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_41", position: 2 },
      { name: "SimPlayerB_41", position: 5 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation042() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_42", position: 9 },
      { name: "SimPlayerB_42", position: 12 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation043() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_43", position: 16 },
      { name: "SimPlayerB_43", position: 19 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation044() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_44", position: 23 },
      { name: "SimPlayerB_44", position: 26 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation045() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_45", position: 30 },
      { name: "SimPlayerB_45", position: 33 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation046() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_46", position: 37 },
      { name: "SimPlayerB_46", position: 40 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation047() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_47", position: 44 },
      { name: "SimPlayerB_47", position: 47 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation048() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_48", position: 51 },
      { name: "SimPlayerB_48", position: 54 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation049() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_49", position: 58 },
      { name: "SimPlayerB_49", position: 61 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation050() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_50", position: 65 },
      { name: "SimPlayerB_50", position: 68 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation051() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_51", position: 72 },
      { name: "SimPlayerB_51", position: 75 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation052() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_52", position: 79 },
      { name: "SimPlayerB_52", position: 82 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation053() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_53", position: 86 },
      { name: "SimPlayerB_53", position: 89 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation054() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_54", position: 93 },
      { name: "SimPlayerB_54", position: 1 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation055() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_55", position: 5 },
      { name: "SimPlayerB_55", position: 8 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation056() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_56", position: 12 },
      { name: "SimPlayerB_56", position: 15 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation057() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_57", position: 19 },
      { name: "SimPlayerB_57", position: 22 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation058() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_58", position: 26 },
      { name: "SimPlayerB_58", position: 29 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation059() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_59", position: 33 },
      { name: "SimPlayerB_59", position: 36 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation060() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_60", position: 40 },
      { name: "SimPlayerB_60", position: 43 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation061() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_61", position: 47 },
      { name: "SimPlayerB_61", position: 50 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation062() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_62", position: 54 },
      { name: "SimPlayerB_62", position: 57 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation063() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_63", position: 61 },
      { name: "SimPlayerB_63", position: 64 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation064() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_64", position: 68 },
      { name: "SimPlayerB_64", position: 71 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation065() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_65", position: 75 },
      { name: "SimPlayerB_65", position: 78 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation066() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_66", position: 82 },
      { name: "SimPlayerB_66", position: 85 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation067() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_67", position: 89 },
      { name: "SimPlayerB_67", position: 92 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation068() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_68", position: 1 },
      { name: "SimPlayerB_68", position: 4 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation069() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_69", position: 8 },
      { name: "SimPlayerB_69", position: 11 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation070() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_70", position: 15 },
      { name: "SimPlayerB_70", position: 18 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation071() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_71", position: 22 },
      { name: "SimPlayerB_71", position: 25 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation072() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_72", position: 29 },
      { name: "SimPlayerB_72", position: 32 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation073() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_73", position: 36 },
      { name: "SimPlayerB_73", position: 39 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation074() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_74", position: 43 },
      { name: "SimPlayerB_74", position: 46 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation075() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_75", position: 50 },
      { name: "SimPlayerB_75", position: 53 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation076() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_76", position: 57 },
      { name: "SimPlayerB_76", position: 60 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation077() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_77", position: 64 },
      { name: "SimPlayerB_77", position: 67 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation078() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_78", position: 71 },
      { name: "SimPlayerB_78", position: 74 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation079() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_79", position: 78 },
      { name: "SimPlayerB_79", position: 81 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation080() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_80", position: 85 },
      { name: "SimPlayerB_80", position: 88 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation081() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_81", position: 92 },
      { name: "SimPlayerB_81", position: 0 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation082() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_82", position: 4 },
      { name: "SimPlayerB_82", position: 7 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation083() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_83", position: 11 },
      { name: "SimPlayerB_83", position: 14 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation084() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_84", position: 18 },
      { name: "SimPlayerB_84", position: 21 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation085() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_85", position: 25 },
      { name: "SimPlayerB_85", position: 28 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation086() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_86", position: 32 },
      { name: "SimPlayerB_86", position: 35 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation087() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_87", position: 39 },
      { name: "SimPlayerB_87", position: 42 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation088() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_88", position: 46 },
      { name: "SimPlayerB_88", position: 49 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation089() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_89", position: 53 },
      { name: "SimPlayerB_89", position: 56 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation090() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_90", position: 60 },
      { name: "SimPlayerB_90", position: 63 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation091() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_91", position: 67 },
      { name: "SimPlayerB_91", position: 70 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation092() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_92", position: 74 },
      { name: "SimPlayerB_92", position: 77 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation093() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_93", position: 81 },
      { name: "SimPlayerB_93", position: 84 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation094() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_94", position: 88 },
      { name: "SimPlayerB_94", position: 91 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation095() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_95", position: 0 },
      { name: "SimPlayerB_95", position: 3 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation096() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_96", position: 7 },
      { name: "SimPlayerB_96", position: 10 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation097() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_97", position: 14 },
      { name: "SimPlayerB_97", position: 17 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation098() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_98", position: 21 },
      { name: "SimPlayerB_98", position: 24 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation099() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_99", position: 28 },
      { name: "SimPlayerB_99", position: 31 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation100() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_100", position: 35 },
      { name: "SimPlayerB_100", position: 38 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation101() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_101", position: 42 },
      { name: "SimPlayerB_101", position: 45 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation102() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_102", position: 49 },
      { name: "SimPlayerB_102", position: 52 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation103() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_103", position: 56 },
      { name: "SimPlayerB_103", position: 59 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation104() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_104", position: 63 },
      { name: "SimPlayerB_104", position: 66 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation105() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_105", position: 70 },
      { name: "SimPlayerB_105", position: 73 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation106() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_106", position: 77 },
      { name: "SimPlayerB_106", position: 80 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation107() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_107", position: 84 },
      { name: "SimPlayerB_107", position: 87 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation108() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_108", position: 91 },
      { name: "SimPlayerB_108", position: 94 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation109() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_109", position: 3 },
      { name: "SimPlayerB_109", position: 6 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation110() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_110", position: 10 },
      { name: "SimPlayerB_110", position: 13 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation111() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_111", position: 17 },
      { name: "SimPlayerB_111", position: 20 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation112() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_112", position: 24 },
      { name: "SimPlayerB_112", position: 27 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation113() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_113", position: 31 },
      { name: "SimPlayerB_113", position: 34 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation114() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_114", position: 38 },
      { name: "SimPlayerB_114", position: 41 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation115() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_115", position: 45 },
      { name: "SimPlayerB_115", position: 48 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation116() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_116", position: 52 },
      { name: "SimPlayerB_116", position: 55 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation117() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_117", position: 59 },
      { name: "SimPlayerB_117", position: 62 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation118() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_118", position: 66 },
      { name: "SimPlayerB_118", position: 69 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation119() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_119", position: 73 },
      { name: "SimPlayerB_119", position: 76 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation120() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_120", position: 80 },
      { name: "SimPlayerB_120", position: 83 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation121() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_121", position: 87 },
      { name: "SimPlayerB_121", position: 90 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation122() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_122", position: 94 },
      { name: "SimPlayerB_122", position: 2 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation123() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_123", position: 6 },
      { name: "SimPlayerB_123", position: 9 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation124() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_124", position: 13 },
      { name: "SimPlayerB_124", position: 16 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation125() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_125", position: 20 },
      { name: "SimPlayerB_125", position: 23 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation126() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_126", position: 27 },
      { name: "SimPlayerB_126", position: 30 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation127() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_127", position: 34 },
      { name: "SimPlayerB_127", position: 37 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation128() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_128", position: 41 },
      { name: "SimPlayerB_128", position: 44 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation129() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_129", position: 48 },
      { name: "SimPlayerB_129", position: 51 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation130() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_130", position: 55 },
      { name: "SimPlayerB_130", position: 58 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation131() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_131", position: 62 },
      { name: "SimPlayerB_131", position: 65 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation132() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_132", position: 69 },
      { name: "SimPlayerB_132", position: 72 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation133() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_133", position: 76 },
      { name: "SimPlayerB_133", position: 79 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation134() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_134", position: 83 },
      { name: "SimPlayerB_134", position: 86 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation135() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_135", position: 90 },
      { name: "SimPlayerB_135", position: 93 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation136() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_136", position: 2 },
      { name: "SimPlayerB_136", position: 5 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation137() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_137", position: 9 },
      { name: "SimPlayerB_137", position: 12 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation138() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_138", position: 16 },
      { name: "SimPlayerB_138", position: 19 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation139() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_139", position: 23 },
      { name: "SimPlayerB_139", position: 26 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation140() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_140", position: 30 },
      { name: "SimPlayerB_140", position: 33 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation141() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_141", position: 37 },
      { name: "SimPlayerB_141", position: 40 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation142() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_142", position: 44 },
      { name: "SimPlayerB_142", position: 47 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation143() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_143", position: 51 },
      { name: "SimPlayerB_143", position: 54 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation144() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_144", position: 58 },
      { name: "SimPlayerB_144", position: 61 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation145() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_145", position: 65 },
      { name: "SimPlayerB_145", position: 68 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation146() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_146", position: 72 },
      { name: "SimPlayerB_146", position: 75 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation147() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_147", position: 79 },
      { name: "SimPlayerB_147", position: 82 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation148() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_148", position: 86 },
      { name: "SimPlayerB_148", position: 89 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation149() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_149", position: 93 },
      { name: "SimPlayerB_149", position: 1 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation150() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_150", position: 5 },
      { name: "SimPlayerB_150", position: 8 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation151() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_151", position: 12 },
      { name: "SimPlayerB_151", position: 15 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation152() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_152", position: 19 },
      { name: "SimPlayerB_152", position: 22 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation153() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_153", position: 26 },
      { name: "SimPlayerB_153", position: 29 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation154() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_154", position: 33 },
      { name: "SimPlayerB_154", position: 36 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation155() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_155", position: 40 },
      { name: "SimPlayerB_155", position: 43 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation156() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_156", position: 47 },
      { name: "SimPlayerB_156", position: 50 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation157() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_157", position: 54 },
      { name: "SimPlayerB_157", position: 57 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation158() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_158", position: 61 },
      { name: "SimPlayerB_158", position: 64 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation159() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_159", position: 68 },
      { name: "SimPlayerB_159", position: 71 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation160() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_160", position: 75 },
      { name: "SimPlayerB_160", position: 78 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation161() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_161", position: 82 },
      { name: "SimPlayerB_161", position: 85 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation162() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_162", position: 89 },
      { name: "SimPlayerB_162", position: 92 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation163() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_163", position: 1 },
      { name: "SimPlayerB_163", position: 4 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation164() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_164", position: 8 },
      { name: "SimPlayerB_164", position: 11 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation165() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_165", position: 15 },
      { name: "SimPlayerB_165", position: 18 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation166() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_166", position: 22 },
      { name: "SimPlayerB_166", position: 25 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation167() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_167", position: 29 },
      { name: "SimPlayerB_167", position: 32 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation168() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_168", position: 36 },
      { name: "SimPlayerB_168", position: 39 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation169() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_169", position: 43 },
      { name: "SimPlayerB_169", position: 46 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation170() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_170", position: 50 },
      { name: "SimPlayerB_170", position: 53 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation171() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_171", position: 57 },
      { name: "SimPlayerB_171", position: 60 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation172() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_172", position: 64 },
      { name: "SimPlayerB_172", position: 67 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation173() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_173", position: 71 },
      { name: "SimPlayerB_173", position: 74 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation174() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_174", position: 78 },
      { name: "SimPlayerB_174", position: 81 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation175() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_175", position: 85 },
      { name: "SimPlayerB_175", position: 88 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation176() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_176", position: 92 },
      { name: "SimPlayerB_176", position: 0 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation177() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_177", position: 4 },
      { name: "SimPlayerB_177", position: 7 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation178() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_178", position: 11 },
      { name: "SimPlayerB_178", position: 14 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation179() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_179", position: 18 },
      { name: "SimPlayerB_179", position: 21 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation180() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_180", position: 25 },
      { name: "SimPlayerB_180", position: 28 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation181() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_181", position: 32 },
      { name: "SimPlayerB_181", position: 35 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation182() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_182", position: 39 },
      { name: "SimPlayerB_182", position: 42 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation183() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_183", position: 46 },
      { name: "SimPlayerB_183", position: 49 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation184() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_184", position: 53 },
      { name: "SimPlayerB_184", position: 56 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation185() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_185", position: 60 },
      { name: "SimPlayerB_185", position: 63 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation186() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_186", position: 67 },
      { name: "SimPlayerB_186", position: 70 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation187() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_187", position: 74 },
      { name: "SimPlayerB_187", position: 77 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation188() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_188", position: 81 },
      { name: "SimPlayerB_188", position: 84 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation189() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_189", position: 88 },
      { name: "SimPlayerB_189", position: 91 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation190() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_190", position: 0 },
      { name: "SimPlayerB_190", position: 3 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation191() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_191", position: 7 },
      { name: "SimPlayerB_191", position: 10 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation192() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_192", position: 14 },
      { name: "SimPlayerB_192", position: 17 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation193() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_193", position: 21 },
      { name: "SimPlayerB_193", position: 24 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation194() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_194", position: 28 },
      { name: "SimPlayerB_194", position: 31 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation195() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_195", position: 35 },
      { name: "SimPlayerB_195", position: 38 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation196() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_196", position: 42 },
      { name: "SimPlayerB_196", position: 45 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation197() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_197", position: 49 },
      { name: "SimPlayerB_197", position: 52 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation198() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_198", position: 56 },
      { name: "SimPlayerB_198", position: 59 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation199() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_199", position: 63 },
      { name: "SimPlayerB_199", position: 66 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation200() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_200", position: 70 },
      { name: "SimPlayerB_200", position: 73 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation201() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_201", position: 77 },
      { name: "SimPlayerB_201", position: 80 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation202() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_202", position: 84 },
      { name: "SimPlayerB_202", position: 87 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation203() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_203", position: 91 },
      { name: "SimPlayerB_203", position: 94 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation204() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_204", position: 3 },
      { name: "SimPlayerB_204", position: 6 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation205() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_205", position: 10 },
      { name: "SimPlayerB_205", position: 13 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation206() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_206", position: 17 },
      { name: "SimPlayerB_206", position: 20 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation207() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_207", position: 24 },
      { name: "SimPlayerB_207", position: 27 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation208() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_208", position: 31 },
      { name: "SimPlayerB_208", position: 34 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation209() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_209", position: 38 },
      { name: "SimPlayerB_209", position: 41 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation210() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_210", position: 45 },
      { name: "SimPlayerB_210", position: 48 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation211() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_211", position: 52 },
      { name: "SimPlayerB_211", position: 55 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation212() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_212", position: 59 },
      { name: "SimPlayerB_212", position: 62 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation213() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_213", position: 66 },
      { name: "SimPlayerB_213", position: 69 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation214() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_214", position: 73 },
      { name: "SimPlayerB_214", position: 76 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation215() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_215", position: 80 },
      { name: "SimPlayerB_215", position: 83 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation216() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_216", position: 87 },
      { name: "SimPlayerB_216", position: 90 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation217() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_217", position: 94 },
      { name: "SimPlayerB_217", position: 2 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation218() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_218", position: 6 },
      { name: "SimPlayerB_218", position: 9 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation219() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_219", position: 13 },
      { name: "SimPlayerB_219", position: 16 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation220() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_220", position: 20 },
      { name: "SimPlayerB_220", position: 23 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation221() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_221", position: 27 },
      { name: "SimPlayerB_221", position: 30 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation222() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_222", position: 34 },
      { name: "SimPlayerB_222", position: 37 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation223() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_223", position: 41 },
      { name: "SimPlayerB_223", position: 44 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation224() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_224", position: 48 },
      { name: "SimPlayerB_224", position: 51 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation225() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_225", position: 55 },
      { name: "SimPlayerB_225", position: 58 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation226() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_226", position: 62 },
      { name: "SimPlayerB_226", position: 65 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation227() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_227", position: 69 },
      { name: "SimPlayerB_227", position: 72 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation228() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_228", position: 76 },
      { name: "SimPlayerB_228", position: 79 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation229() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_229", position: 83 },
      { name: "SimPlayerB_229", position: 86 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation230() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_230", position: 90 },
      { name: "SimPlayerB_230", position: 93 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation231() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_231", position: 2 },
      { name: "SimPlayerB_231", position: 5 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation232() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_232", position: 9 },
      { name: "SimPlayerB_232", position: 12 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation233() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_233", position: 16 },
      { name: "SimPlayerB_233", position: 19 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation234() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_234", position: 23 },
      { name: "SimPlayerB_234", position: 26 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation235() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_235", position: 30 },
      { name: "SimPlayerB_235", position: 33 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation236() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_236", position: 37 },
      { name: "SimPlayerB_236", position: 40 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation237() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_237", position: 44 },
      { name: "SimPlayerB_237", position: 47 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation238() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_238", position: 51 },
      { name: "SimPlayerB_238", position: 54 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation239() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_239", position: 58 },
      { name: "SimPlayerB_239", position: 61 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation240() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_240", position: 65 },
      { name: "SimPlayerB_240", position: 68 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation241() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_241", position: 72 },
      { name: "SimPlayerB_241", position: 75 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation242() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_242", position: 79 },
      { name: "SimPlayerB_242", position: 82 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation243() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_243", position: 86 },
      { name: "SimPlayerB_243", position: 89 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation244() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_244", position: 93 },
      { name: "SimPlayerB_244", position: 1 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation245() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_245", position: 5 },
      { name: "SimPlayerB_245", position: 8 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation246() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_246", position: 12 },
      { name: "SimPlayerB_246", position: 15 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation247() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_247", position: 19 },
      { name: "SimPlayerB_247", position: 22 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation248() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_248", position: 26 },
      { name: "SimPlayerB_248", position: 29 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation249() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_249", position: 33 },
      { name: "SimPlayerB_249", position: 36 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation250() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_250", position: 40 },
      { name: "SimPlayerB_250", position: 43 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation251() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_251", position: 47 },
      { name: "SimPlayerB_251", position: 50 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation252() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_252", position: 54 },
      { name: "SimPlayerB_252", position: 57 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation253() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_253", position: 61 },
      { name: "SimPlayerB_253", position: 64 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation254() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_254", position: 68 },
      { name: "SimPlayerB_254", position: 71 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation255() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_255", position: 75 },
      { name: "SimPlayerB_255", position: 78 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation256() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_256", position: 82 },
      { name: "SimPlayerB_256", position: 85 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation257() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_257", position: 89 },
      { name: "SimPlayerB_257", position: 92 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation258() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_258", position: 1 },
      { name: "SimPlayerB_258", position: 4 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation259() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_259", position: 8 },
      { name: "SimPlayerB_259", position: 11 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation260() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_260", position: 15 },
      { name: "SimPlayerB_260", position: 18 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation261() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_261", position: 22 },
      { name: "SimPlayerB_261", position: 25 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation262() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_262", position: 29 },
      { name: "SimPlayerB_262", position: 32 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation263() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_263", position: 36 },
      { name: "SimPlayerB_263", position: 39 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation264() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_264", position: 43 },
      { name: "SimPlayerB_264", position: 46 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation265() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_265", position: 50 },
      { name: "SimPlayerB_265", position: 53 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation266() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_266", position: 57 },
      { name: "SimPlayerB_266", position: 60 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation267() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_267", position: 64 },
      { name: "SimPlayerB_267", position: 67 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation268() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_268", position: 71 },
      { name: "SimPlayerB_268", position: 74 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation269() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_269", position: 78 },
      { name: "SimPlayerB_269", position: 81 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation270() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_270", position: 85 },
      { name: "SimPlayerB_270", position: 88 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation271() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_271", position: 92 },
      { name: "SimPlayerB_271", position: 0 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation272() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_272", position: 4 },
      { name: "SimPlayerB_272", position: 7 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation273() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_273", position: 11 },
      { name: "SimPlayerB_273", position: 14 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation274() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_274", position: 18 },
      { name: "SimPlayerB_274", position: 21 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation275() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_275", position: 25 },
      { name: "SimPlayerB_275", position: 28 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation276() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_276", position: 32 },
      { name: "SimPlayerB_276", position: 35 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation277() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_277", position: 39 },
      { name: "SimPlayerB_277", position: 42 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation278() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_278", position: 46 },
      { name: "SimPlayerB_278", position: 49 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation279() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_279", position: 53 },
      { name: "SimPlayerB_279", position: 56 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation280() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_280", position: 60 },
      { name: "SimPlayerB_280", position: 63 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation281() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_281", position: 67 },
      { name: "SimPlayerB_281", position: 70 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation282() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_282", position: 74 },
      { name: "SimPlayerB_282", position: 77 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation283() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_283", position: 81 },
      { name: "SimPlayerB_283", position: 84 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation284() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_284", position: 88 },
      { name: "SimPlayerB_284", position: 91 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation285() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_285", position: 0 },
      { name: "SimPlayerB_285", position: 3 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation286() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_286", position: 7 },
      { name: "SimPlayerB_286", position: 10 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation287() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_287", position: 14 },
      { name: "SimPlayerB_287", position: 17 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation288() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_288", position: 21 },
      { name: "SimPlayerB_288", position: 24 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation289() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_289", position: 28 },
      { name: "SimPlayerB_289", position: 31 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation290() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_290", position: 35 },
      { name: "SimPlayerB_290", position: 38 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation291() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_291", position: 42 },
      { name: "SimPlayerB_291", position: 45 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation292() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_292", position: 49 },
      { name: "SimPlayerB_292", position: 52 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation293() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_293", position: 56 },
      { name: "SimPlayerB_293", position: 59 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation294() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_294", position: 63 },
      { name: "SimPlayerB_294", position: 66 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation295() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_295", position: 70 },
      { name: "SimPlayerB_295", position: 73 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation296() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_296", position: 77 },
      { name: "SimPlayerB_296", position: 80 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation297() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_297", position: 84 },
      { name: "SimPlayerB_297", position: 87 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation298() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_298", position: 91 },
      { name: "SimPlayerB_298", position: 94 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation299() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_299", position: 3 },
      { name: "SimPlayerB_299", position: 6 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation300() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_300", position: 10 },
      { name: "SimPlayerB_300", position: 13 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation301() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_301", position: 17 },
      { name: "SimPlayerB_301", position: 20 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation302() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_302", position: 24 },
      { name: "SimPlayerB_302", position: 27 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation303() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_303", position: 31 },
      { name: "SimPlayerB_303", position: 34 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation304() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_304", position: 38 },
      { name: "SimPlayerB_304", position: 41 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation305() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_305", position: 45 },
      { name: "SimPlayerB_305", position: 48 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation306() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_306", position: 52 },
      { name: "SimPlayerB_306", position: 55 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation307() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_307", position: 59 },
      { name: "SimPlayerB_307", position: 62 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation308() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_308", position: 66 },
      { name: "SimPlayerB_308", position: 69 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation309() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_309", position: 73 },
      { name: "SimPlayerB_309", position: 76 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation310() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_310", position: 80 },
      { name: "SimPlayerB_310", position: 83 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation311() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_311", position: 87 },
      { name: "SimPlayerB_311", position: 90 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation312() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_312", position: 94 },
      { name: "SimPlayerB_312", position: 2 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation313() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_313", position: 6 },
      { name: "SimPlayerB_313", position: 9 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation314() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_314", position: 13 },
      { name: "SimPlayerB_314", position: 16 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation315() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_315", position: 20 },
      { name: "SimPlayerB_315", position: 23 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation316() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_316", position: 27 },
      { name: "SimPlayerB_316", position: 30 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation317() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_317", position: 34 },
      { name: "SimPlayerB_317", position: 37 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation318() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_318", position: 41 },
      { name: "SimPlayerB_318", position: 44 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation319() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_319", position: 48 },
      { name: "SimPlayerB_319", position: 51 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation320() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_320", position: 55 },
      { name: "SimPlayerB_320", position: 58 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation321() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_321", position: 62 },
      { name: "SimPlayerB_321", position: 65 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation322() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_322", position: 69 },
      { name: "SimPlayerB_322", position: 72 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation323() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_323", position: 76 },
      { name: "SimPlayerB_323", position: 79 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation324() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_324", position: 83 },
      { name: "SimPlayerB_324", position: 86 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation325() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_325", position: 90 },
      { name: "SimPlayerB_325", position: 93 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation326() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_326", position: 2 },
      { name: "SimPlayerB_326", position: 5 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation327() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_327", position: 9 },
      { name: "SimPlayerB_327", position: 12 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation328() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_328", position: 16 },
      { name: "SimPlayerB_328", position: 19 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation329() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_329", position: 23 },
      { name: "SimPlayerB_329", position: 26 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation330() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_330", position: 30 },
      { name: "SimPlayerB_330", position: 33 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation331() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_331", position: 37 },
      { name: "SimPlayerB_331", position: 40 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation332() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_332", position: 44 },
      { name: "SimPlayerB_332", position: 47 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation333() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_333", position: 51 },
      { name: "SimPlayerB_333", position: 54 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation334() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_334", position: 58 },
      { name: "SimPlayerB_334", position: 61 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation335() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_335", position: 65 },
      { name: "SimPlayerB_335", position: 68 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation336() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_336", position: 72 },
      { name: "SimPlayerB_336", position: 75 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation337() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_337", position: 79 },
      { name: "SimPlayerB_337", position: 82 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation338() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_338", position: 86 },
      { name: "SimPlayerB_338", position: 89 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation339() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_339", position: 93 },
      { name: "SimPlayerB_339", position: 1 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation340() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_340", position: 5 },
      { name: "SimPlayerB_340", position: 8 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation341() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_341", position: 12 },
      { name: "SimPlayerB_341", position: 15 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation342() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_342", position: 19 },
      { name: "SimPlayerB_342", position: 22 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation343() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_343", position: 26 },
      { name: "SimPlayerB_343", position: 29 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation344() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_344", position: 33 },
      { name: "SimPlayerB_344", position: 36 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation345() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_345", position: 40 },
      { name: "SimPlayerB_345", position: 43 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation346() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_346", position: 47 },
      { name: "SimPlayerB_346", position: 50 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation347() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_347", position: 54 },
      { name: "SimPlayerB_347", position: 57 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation348() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_348", position: 61 },
      { name: "SimPlayerB_348", position: 64 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation349() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_349", position: 68 },
      { name: "SimPlayerB_349", position: 71 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation350() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_350", position: 75 },
      { name: "SimPlayerB_350", position: 78 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation351() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_351", position: 82 },
      { name: "SimPlayerB_351", position: 85 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation352() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_352", position: 89 },
      { name: "SimPlayerB_352", position: 92 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation353() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_353", position: 1 },
      { name: "SimPlayerB_353", position: 4 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation354() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_354", position: 8 },
      { name: "SimPlayerB_354", position: 11 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation355() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_355", position: 15 },
      { name: "SimPlayerB_355", position: 18 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation356() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_356", position: 22 },
      { name: "SimPlayerB_356", position: 25 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation357() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_357", position: 29 },
      { name: "SimPlayerB_357", position: 32 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation358() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_358", position: 36 },
      { name: "SimPlayerB_358", position: 39 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation359() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_359", position: 43 },
      { name: "SimPlayerB_359", position: 46 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation360() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_360", position: 50 },
      { name: "SimPlayerB_360", position: 53 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation361() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_361", position: 57 },
      { name: "SimPlayerB_361", position: 60 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation362() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_362", position: 64 },
      { name: "SimPlayerB_362", position: 67 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation363() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_363", position: 71 },
      { name: "SimPlayerB_363", position: 74 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation364() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_364", position: 78 },
      { name: "SimPlayerB_364", position: 81 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation365() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_365", position: 85 },
      { name: "SimPlayerB_365", position: 88 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation366() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_366", position: 92 },
      { name: "SimPlayerB_366", position: 0 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation367() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_367", position: 4 },
      { name: "SimPlayerB_367", position: 7 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation368() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_368", position: 11 },
      { name: "SimPlayerB_368", position: 14 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation369() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_369", position: 18 },
      { name: "SimPlayerB_369", position: 21 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation370() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_370", position: 25 },
      { name: "SimPlayerB_370", position: 28 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation371() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_371", position: 32 },
      { name: "SimPlayerB_371", position: 35 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation372() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_372", position: 39 },
      { name: "SimPlayerB_372", position: 42 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation373() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_373", position: 46 },
      { name: "SimPlayerB_373", position: 49 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation374() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_374", position: 53 },
      { name: "SimPlayerB_374", position: 56 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation375() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_375", position: 60 },
      { name: "SimPlayerB_375", position: 63 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation376() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_376", position: 67 },
      { name: "SimPlayerB_376", position: 70 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation377() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_377", position: 74 },
      { name: "SimPlayerB_377", position: 77 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation378() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_378", position: 81 },
      { name: "SimPlayerB_378", position: 84 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation379() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_379", position: 88 },
      { name: "SimPlayerB_379", position: 91 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation380() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_380", position: 0 },
      { name: "SimPlayerB_380", position: 3 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation381() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_381", position: 7 },
      { name: "SimPlayerB_381", position: 10 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation382() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_382", position: 14 },
      { name: "SimPlayerB_382", position: 17 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation383() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_383", position: 21 },
      { name: "SimPlayerB_383", position: 24 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation384() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_384", position: 28 },
      { name: "SimPlayerB_384", position: 31 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation385() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_385", position: 35 },
      { name: "SimPlayerB_385", position: 38 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation386() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_386", position: 42 },
      { name: "SimPlayerB_386", position: 45 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation387() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_387", position: 49 },
      { name: "SimPlayerB_387", position: 52 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation388() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_388", position: 56 },
      { name: "SimPlayerB_388", position: 59 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation389() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_389", position: 63 },
      { name: "SimPlayerB_389", position: 66 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation390() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_390", position: 70 },
      { name: "SimPlayerB_390", position: 73 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation391() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_391", position: 77 },
      { name: "SimPlayerB_391", position: 80 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation392() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_392", position: 84 },
      { name: "SimPlayerB_392", position: 87 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation393() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_393", position: 91 },
      { name: "SimPlayerB_393", position: 94 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation394() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_394", position: 3 },
      { name: "SimPlayerB_394", position: 6 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation395() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_395", position: 10 },
      { name: "SimPlayerB_395", position: 13 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation396() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_396", position: 17 },
      { name: "SimPlayerB_396", position: 20 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation397() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_397", position: 24 },
      { name: "SimPlayerB_397", position: 27 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation398() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_398", position: 31 },
      { name: "SimPlayerB_398", position: 34 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation399() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_399", position: 38 },
      { name: "SimPlayerB_399", position: 41 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation400() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_400", position: 45 },
      { name: "SimPlayerB_400", position: 48 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation401() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_401", position: 52 },
      { name: "SimPlayerB_401", position: 55 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation402() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_402", position: 59 },
      { name: "SimPlayerB_402", position: 62 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation403() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_403", position: 66 },
      { name: "SimPlayerB_403", position: 69 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation404() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_404", position: 73 },
      { name: "SimPlayerB_404", position: 76 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation405() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_405", position: 80 },
      { name: "SimPlayerB_405", position: 83 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation406() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_406", position: 87 },
      { name: "SimPlayerB_406", position: 90 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation407() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_407", position: 94 },
      { name: "SimPlayerB_407", position: 2 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation408() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_408", position: 6 },
      { name: "SimPlayerB_408", position: 9 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation409() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_409", position: 13 },
      { name: "SimPlayerB_409", position: 16 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation410() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_410", position: 20 },
      { name: "SimPlayerB_410", position: 23 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation411() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_411", position: 27 },
      { name: "SimPlayerB_411", position: 30 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation412() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_412", position: 34 },
      { name: "SimPlayerB_412", position: 37 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation413() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_413", position: 41 },
      { name: "SimPlayerB_413", position: 44 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation414() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_414", position: 48 },
      { name: "SimPlayerB_414", position: 51 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation415() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_415", position: 55 },
      { name: "SimPlayerB_415", position: 58 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation416() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_416", position: 62 },
      { name: "SimPlayerB_416", position: 65 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation417() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_417", position: 69 },
      { name: "SimPlayerB_417", position: 72 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation418() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_418", position: 76 },
      { name: "SimPlayerB_418", position: 79 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation419() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_419", position: 83 },
      { name: "SimPlayerB_419", position: 86 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation420() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_420", position: 90 },
      { name: "SimPlayerB_420", position: 93 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation421() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_421", position: 2 },
      { name: "SimPlayerB_421", position: 5 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation422() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_422", position: 9 },
      { name: "SimPlayerB_422", position: 12 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation423() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_423", position: 16 },
      { name: "SimPlayerB_423", position: 19 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation424() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_424", position: 23 },
      { name: "SimPlayerB_424", position: 26 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation425() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_425", position: 30 },
      { name: "SimPlayerB_425", position: 33 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation426() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_426", position: 37 },
      { name: "SimPlayerB_426", position: 40 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation427() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_427", position: 44 },
      { name: "SimPlayerB_427", position: 47 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation428() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_428", position: 51 },
      { name: "SimPlayerB_428", position: 54 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation429() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_429", position: 58 },
      { name: "SimPlayerB_429", position: 61 }
    ]
  };
  const move = applyMove(room, false);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}
function testSimulation430() {
  const room = {
    turnIndex: 0,
    consecutiveSixes: 0,
    status: "playing",
    winner: null,
    players: [
      { name: "SimPlayerA_430", position: 65 },
      { name: "SimPlayerB_430", position: 68 }
    ]
  };
  const move = applyMove(room, true);
  assert(move.roll >= 1 && move.roll <= 6);
  assert(move.finalPos >= 1 && move.finalPos <= 100);
  assert(LADDERS[2] === 38 && SNAKES[99] === 54);
}

function runAllSimulations() {
  testSimulation001();
  testSimulation002();
  testSimulation003();
  testSimulation004();
  testSimulation005();
  testSimulation006();
  testSimulation007();
  testSimulation008();
  testSimulation009();
  testSimulation010();
  testSimulation011();
  testSimulation012();
  testSimulation013();
  testSimulation014();
  testSimulation015();
  testSimulation016();
  testSimulation017();
  testSimulation018();
  testSimulation019();
  testSimulation020();
  testSimulation021();
  testSimulation022();
  testSimulation023();
  testSimulation024();
  testSimulation025();
  testSimulation026();
  testSimulation027();
  testSimulation028();
  testSimulation029();
  testSimulation030();
  testSimulation031();
  testSimulation032();
  testSimulation033();
  testSimulation034();
  testSimulation035();
  testSimulation036();
  testSimulation037();
  testSimulation038();
  testSimulation039();
  testSimulation040();
  testSimulation041();
  testSimulation042();
  testSimulation043();
  testSimulation044();
  testSimulation045();
  testSimulation046();
  testSimulation047();
  testSimulation048();
  testSimulation049();
  testSimulation050();
  testSimulation051();
  testSimulation052();
  testSimulation053();
  testSimulation054();
  testSimulation055();
  testSimulation056();
  testSimulation057();
  testSimulation058();
  testSimulation059();
  testSimulation060();
  testSimulation061();
  testSimulation062();
  testSimulation063();
  testSimulation064();
  testSimulation065();
  testSimulation066();
  testSimulation067();
  testSimulation068();
  testSimulation069();
  testSimulation070();
  testSimulation071();
  testSimulation072();
  testSimulation073();
  testSimulation074();
  testSimulation075();
  testSimulation076();
  testSimulation077();
  testSimulation078();
  testSimulation079();
  testSimulation080();
  testSimulation081();
  testSimulation082();
  testSimulation083();
  testSimulation084();
  testSimulation085();
  testSimulation086();
  testSimulation087();
  testSimulation088();
  testSimulation089();
  testSimulation090();
  testSimulation091();
  testSimulation092();
  testSimulation093();
  testSimulation094();
  testSimulation095();
  testSimulation096();
  testSimulation097();
  testSimulation098();
  testSimulation099();
  testSimulation100();
  testSimulation101();
  testSimulation102();
  testSimulation103();
  testSimulation104();
  testSimulation105();
  testSimulation106();
  testSimulation107();
  testSimulation108();
  testSimulation109();
  testSimulation110();
  testSimulation111();
  testSimulation112();
  testSimulation113();
  testSimulation114();
  testSimulation115();
  testSimulation116();
  testSimulation117();
  testSimulation118();
  testSimulation119();
  testSimulation120();
  testSimulation121();
  testSimulation122();
  testSimulation123();
  testSimulation124();
  testSimulation125();
  testSimulation126();
  testSimulation127();
  testSimulation128();
  testSimulation129();
  testSimulation130();
  testSimulation131();
  testSimulation132();
  testSimulation133();
  testSimulation134();
  testSimulation135();
  testSimulation136();
  testSimulation137();
  testSimulation138();
  testSimulation139();
  testSimulation140();
  testSimulation141();
  testSimulation142();
  testSimulation143();
  testSimulation144();
  testSimulation145();
  testSimulation146();
  testSimulation147();
  testSimulation148();
  testSimulation149();
  testSimulation150();
  testSimulation151();
  testSimulation152();
  testSimulation153();
  testSimulation154();
  testSimulation155();
  testSimulation156();
  testSimulation157();
  testSimulation158();
  testSimulation159();
  testSimulation160();
  testSimulation161();
  testSimulation162();
  testSimulation163();
  testSimulation164();
  testSimulation165();
  testSimulation166();
  testSimulation167();
  testSimulation168();
  testSimulation169();
  testSimulation170();
  testSimulation171();
  testSimulation172();
  testSimulation173();
  testSimulation174();
  testSimulation175();
  testSimulation176();
  testSimulation177();
  testSimulation178();
  testSimulation179();
  testSimulation180();
  testSimulation181();
  testSimulation182();
  testSimulation183();
  testSimulation184();
  testSimulation185();
  testSimulation186();
  testSimulation187();
  testSimulation188();
  testSimulation189();
  testSimulation190();
  testSimulation191();
  testSimulation192();
  testSimulation193();
  testSimulation194();
  testSimulation195();
  testSimulation196();
  testSimulation197();
  testSimulation198();
  testSimulation199();
  testSimulation200();
  testSimulation201();
  testSimulation202();
  testSimulation203();
  testSimulation204();
  testSimulation205();
  testSimulation206();
  testSimulation207();
  testSimulation208();
  testSimulation209();
  testSimulation210();
  testSimulation211();
  testSimulation212();
  testSimulation213();
  testSimulation214();
  testSimulation215();
  testSimulation216();
  testSimulation217();
  testSimulation218();
  testSimulation219();
  testSimulation220();
  testSimulation221();
  testSimulation222();
  testSimulation223();
  testSimulation224();
  testSimulation225();
  testSimulation226();
  testSimulation227();
  testSimulation228();
  testSimulation229();
  testSimulation230();
  testSimulation231();
  testSimulation232();
  testSimulation233();
  testSimulation234();
  testSimulation235();
  testSimulation236();
  testSimulation237();
  testSimulation238();
  testSimulation239();
  testSimulation240();
  testSimulation241();
  testSimulation242();
  testSimulation243();
  testSimulation244();
  testSimulation245();
  testSimulation246();
  testSimulation247();
  testSimulation248();
  testSimulation249();
  testSimulation250();
  testSimulation251();
  testSimulation252();
  testSimulation253();
  testSimulation254();
  testSimulation255();
  testSimulation256();
  testSimulation257();
  testSimulation258();
  testSimulation259();
  testSimulation260();
  testSimulation261();
  testSimulation262();
  testSimulation263();
  testSimulation264();
  testSimulation265();
  testSimulation266();
  testSimulation267();
  testSimulation268();
  testSimulation269();
  testSimulation270();
  testSimulation271();
  testSimulation272();
  testSimulation273();
  testSimulation274();
  testSimulation275();
  testSimulation276();
  testSimulation277();
  testSimulation278();
  testSimulation279();
  testSimulation280();
  testSimulation281();
  testSimulation282();
  testSimulation283();
  testSimulation284();
  testSimulation285();
  testSimulation286();
  testSimulation287();
  testSimulation288();
  testSimulation289();
  testSimulation290();
  testSimulation291();
  testSimulation292();
  testSimulation293();
  testSimulation294();
  testSimulation295();
  testSimulation296();
  testSimulation297();
  testSimulation298();
  testSimulation299();
  testSimulation300();
  testSimulation301();
  testSimulation302();
  testSimulation303();
  testSimulation304();
  testSimulation305();
  testSimulation306();
  testSimulation307();
  testSimulation308();
  testSimulation309();
  testSimulation310();
  testSimulation311();
  testSimulation312();
  testSimulation313();
  testSimulation314();
  testSimulation315();
  testSimulation316();
  testSimulation317();
  testSimulation318();
  testSimulation319();
  testSimulation320();
  testSimulation321();
  testSimulation322();
  testSimulation323();
  testSimulation324();
  testSimulation325();
  testSimulation326();
  testSimulation327();
  testSimulation328();
  testSimulation329();
  testSimulation330();
  testSimulation331();
  testSimulation332();
  testSimulation333();
  testSimulation334();
  testSimulation335();
  testSimulation336();
  testSimulation337();
  testSimulation338();
  testSimulation339();
  testSimulation340();
  testSimulation341();
  testSimulation342();
  testSimulation343();
  testSimulation344();
  testSimulation345();
  testSimulation346();
  testSimulation347();
  testSimulation348();
  testSimulation349();
  testSimulation350();
  testSimulation351();
  testSimulation352();
  testSimulation353();
  testSimulation354();
  testSimulation355();
  testSimulation356();
  testSimulation357();
  testSimulation358();
  testSimulation359();
  testSimulation360();
  testSimulation361();
  testSimulation362();
  testSimulation363();
  testSimulation364();
  testSimulation365();
  testSimulation366();
  testSimulation367();
  testSimulation368();
  testSimulation369();
  testSimulation370();
  testSimulation371();
  testSimulation372();
  testSimulation373();
  testSimulation374();
  testSimulation375();
  testSimulation376();
  testSimulation377();
  testSimulation378();
  testSimulation379();
  testSimulation380();
  testSimulation381();
  testSimulation382();
  testSimulation383();
  testSimulation384();
  testSimulation385();
  testSimulation386();
  testSimulation387();
  testSimulation388();
  testSimulation389();
  testSimulation390();
  testSimulation391();
  testSimulation392();
  testSimulation393();
  testSimulation394();
  testSimulation395();
  testSimulation396();
  testSimulation397();
  testSimulation398();
  testSimulation399();
  testSimulation400();
  testSimulation401();
  testSimulation402();
  testSimulation403();
  testSimulation404();
  testSimulation405();
  testSimulation406();
  testSimulation407();
  testSimulation408();
  testSimulation409();
  testSimulation410();
  testSimulation411();
  testSimulation412();
  testSimulation413();
  testSimulation414();
  testSimulation415();
  testSimulation416();
  testSimulation417();
  testSimulation418();
  testSimulation419();
  testSimulation420();
  testSimulation421();
  testSimulation422();
  testSimulation423();
  testSimulation424();
  testSimulation425();
  testSimulation426();
  testSimulation427();
  testSimulation428();
  testSimulation429();
  testSimulation430();
  const sampleRoll = rollSecureDice();
  assert(sampleRoll >= 1 && sampleRoll <= 6);
  console.log("All 430 simulation tests passed.");
}
runAllSimulations();
