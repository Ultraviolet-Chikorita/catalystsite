const ROWS = 30;
const COLS = 80;
const LETTER_SPACING = 0;

const container = document.getElementById("container");
container.style.gridTemplateRows = `repeat(${ROWS}, 1fr)`;
container.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;

const CHAR_MAP = {
  C: [
    " .####",
    " #....",
    " #....",
    " #....",
    " #....",
    " #....",
    " .####"
  ],
  A: [
    " .###.",
    " #...#",
    " #...#",
    " #####",
    " #...#",
    " #...#",
    " #...#"
  ],
  T: [
    " #####",
    " ..#..",
    " ..#..",
    " ..#..",
    " ..#..",
    " ..#..",
    " ..#.."
  ],
  L: [
    " #....",
    " #....",
    " #....",
    " #....",
    " #....",
    " #....",
    " #####"
  ],
  Y: [
    " #...#",
    " #...#",
    " .#.#.",
    " ..#..",
    " ..#..",
    " ..#..",
    " ..#.."
  ],
  S: [
    " .####",
    " #....",
    " #....",
    " .###.",
    " ....#",
    " ....#",
    " ####."
  ]
};

function getIndicesForText(text, startRow, startCol) {
  const indices = [];
  let currentCol = startCol;

  for (const char of text) {
    const pattern = CHAR_MAP[char.toUpperCase()];
    if (pattern) {
      pattern.forEach((rowStr, r) => {
        for (let c = 0; c < rowStr.length; c++) {
          if (rowStr[c] === "#") {
            const index = (startRow + r) * COLS + (currentCol + c);
            indices.push(index);
          }
        }
      });
      currentCol += pattern[0].length + LETTER_SPACING;
    } else {
      currentCol += 2;
    }
  }
  return indices;
}

const textToRender = "CATALYST";
let totalWidth = 0;
for (const char of textToRender) {
  const pattern = CHAR_MAP[char.toUpperCase()];
  if (pattern) {
    totalWidth += pattern[0].length;
  }
  totalWidth += LETTER_SPACING;
}

const startRow = Math.floor((ROWS - 7) / 2);
const startCol = Math.floor((COLS - totalWidth) / 2);

const ACTIVE_INDICES = getIndicesForText(textToRender, startRow, startCol);
const activeSet = new Set(ACTIVE_INDICES);

const tile = document.createElement("div");
tile.className = "tile";

const fragment = document.createDocumentFragment();

for (let i = 0; i < ROWS * COLS; i++) {
  const clone = tile.cloneNode(false);
  if (activeSet.has(i)) {
    clone.classList.add("active");
  }
  fragment.appendChild(clone);
}

container.appendChild(fragment);
