const BINS = [
  {
    id: "recycling",
    name: "Blue Recycling Bin",
    theme: "bin-blue",
    description: "Clean paper, cardboard, metal cans, glass bottles, and rigid plastic containers.",
    logo: `
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2d7ea3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/>
        <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/>
        <path d="m14 16-3 3 3 3"/>
        <path d="M8.293 13.596 7.196 9.5 3.1 10.598"/>
        <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/>
        <path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>
      </svg>
    `
  },
  {
    id: "compost",
    name: "Green Compost / Organics",
    theme: "bin-green",
    description: "Food scraps, fruit peels, coffee grounds, yard trimmings, and uncoated food-soiled paper.",
    logo: `
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2f855a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
      </svg>
    `
  },
  {
    id: "landfill",
    name: "Landfill / General Trash",
    theme: "bin-pink",
    description: "Plastic straws, chip bags, styrofoam, broken ceramics, and non-recyclable wrappers.",
    logo: `
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#b8326a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 6h18"/>
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
        <line x1="10" y1="11" x2="10" y2="17"/>
        <line x1="14" y1="11" x2="14" y2="17"/>
      </svg>
    `
  },
  {
    id: "ewaste",
    name: "E-Waste (Electronics)",
    theme: "bin-yellow",
    description: "Phones, laptops, chargers, cables, circuit boards, and small electronic devices.",
    logo: `
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9c7a16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2"/>
        <rect x="9" y="9" width="6" height="6"/>
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>
      </svg>
    `
  },
  {
    id: "hazardous",
    name: "Hazardous Waste",
    theme: "bin-pink",
    description: "Batteries, paint cans, fluorescent bulbs, motor oil, and chemical cleaners.",
    logo: `
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#b8326a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
        <line x1="12" y1="9" x2="12" y2="13"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    `
  },
  {
    id: "wood",
    name: "Wood & Bulk Yard/Construction",
    theme: "bin-yellow",
    description: "Scrap lumber, wooden pallets, untreated timber, and bulky wooden furniture pieces.",
    logo: `
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9c7a16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 4h14v4H5z"/>
        <path d="M3 10h18v4H3z"/>
        <path d="M6 16h12v4H6z"/>
      </svg>
    `
  }
];

const ITEMS = [
  {
    id: "paper",
    name: "Clean Office Paper",
    bin: "recycling",
    tip: "Clean, dry paper goes straight into the Blue Recycling Bin.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2d7ea3" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>`
  },
  {
    id: "cardboard",
    name: "Cardboard Box",
    bin: "recycling",
    tip: "Flatten clean cardboard boxes before placing them in Recycling.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2d7ea3" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`
  },
  {
    id: "soda-can",
    name: "Aluminum Soda Can",
    bin: "recycling",
    tip: "Empty aluminum cans are endlessly recyclable!",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2d7ea3" stroke-width="2"><rect x="6" y="3" width="12" height="18" rx="3"/><line x1="6" y1="7" x2="18" y2="7"/><line x1="6" y1="17" x2="18" y2="17"/></svg>`
  },
  {
    id: "glass-jar",
    name: "Rinsed Glass Jar",
    bin: "recycling",
    tip: "Rinse out food residue first, then recycle glass jars and bottles.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2d7ea3" stroke-width="2"><rect x="7" y="6" width="10" height="15" rx="2"/><path d="M8 3h8v3H8z"/></svg>`
  },
  {
    id: "water-bottle",
    name: "Plastic Water Bottle",
    bin: "recycling",
    tip: "Rigid plastic bottles (#1 & #2) belong in the Blue Recycling Bin.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2d7ea3" stroke-width="2"><path d="M10 2h4v3l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3V2z"/></svg>`
  },
  {
    id: "plastic-straw",
    name: "Plastic Straw",
    bin: "landfill",
    tip: "Plastic straws are too small and lightweight for sorting machines—they go in Landfill Trash.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#b8326a" stroke-width="2.3"><path d="M7 21 15 5l4-2"/></svg>`
  },
  {
    id: "chip-bag",
    name: "Foil Chip Bag",
    bin: "landfill",
    tip: "Multi-layer metallized snack bags cannot be recycled curbside.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#b8326a" stroke-width="2"><path d="M6 3h12l-1 18H7L6 3z"/><path d="M6 7h12"/><path d="M7 17h10"/></svg>`
  },
  {
    id: "styrofoam",
    name: "Styrofoam Cup",
    bin: "landfill",
    tip: "Expanded polystyrene foam breaks apart in sorting equipment and goes in Trash.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#b8326a" stroke-width="2"><path d="M6 4h12l-2 16H8L6 4z"/><line x1="5" y1="4" x2="19" y2="4"/></svg>`
  },
  {
    id: "banana-peel",
    name: "Banana Peel & Food Scraps",
    bin: "compost",
    tip: "Fruit and vegetable scraps turn into nutrient-rich soil in Green Compost.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2f855a" stroke-width="2"><path d="M4 17c4 2 11 1 15-5 1-2 1-5 0-7-2 4-7 8-15 12Z"/></svg>`
  },
  {
    id: "coffee-grounds",
    name: "Coffee Grounds & Paper Filter",
    bin: "compost",
    tip: "Coffee grounds and unbleached paper filters go right into Compost.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2f855a" stroke-width="2"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/></svg>`
  },
  {
    id: "pizza-box",
    name: "Greasy Pizza Box",
    bin: "compost",
    tip: "Oil-soaked cardboard contaminates paper recycling—put greasy boxes in Compost!",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2f855a" stroke-width="2"><path d="M12 3 3 19h18L12 3z"/><circle cx="12" cy="13" r="1.5"/><circle cx="9.5" cy="16.5" r="1"/></svg>`
  },
  {
    id: "old-phone",
    name: "Broken Smartphone",
    bin: "ewaste",
    tip: "Phones contain precious metals and lithium batteries—take them to E-Waste.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9c7a16" stroke-width="2"><rect x="7" y="2" width="10" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`
  },
  {
    id: "usb-cables",
    name: "Tangled Charger Cables",
    bin: "ewaste",
    tip: "Cords and chargers wrap around recycling machinery—drop them at E-Waste.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9c7a16" stroke-width="2"><path d="M7 7h10v6a5 5 0 0 1-10 0V7z"/><path d="M9 3v4M15 3v4M12 18v3"/></svg>`
  },
  {
    id: "old-laptop",
    name: "Old Laptop",
    bin: "ewaste",
    tip: "Computers and electronics require certified E-Waste recycling.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9c7a16" stroke-width="2"><rect x="4" y="4" width="16" height="11" rx="2"/><path d="M2 19h20"/></svg>`
  },
  {
    id: "batteries",
    name: "AA & Lithium Batteries",
    bin: "hazardous",
    tip: "Batteries can spark fires in garbage trucks—bring them to Hazardous Waste.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#b8326a" stroke-width="2"><rect x="6" y="6" width="12" height="15" rx="2"/><path d="M10 3h4v3h-4z"/><line x1="12" y1="10" x2="12" y2="14"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`
  },
  {
    id: "paint-can",
    name: "Leftover Paint Can",
    bin: "hazardous",
    tip: "Liquid paint and solvents belong at a Household Hazardous Waste facility.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#b8326a" stroke-width="2"><rect x="6" y="7" width="12" height="13" rx="2"/><path d="M6 10c3 2 5-1 7 1s3 1 5 0"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/></svg>`
  },
  {
    id: "wood-planks",
    name: "Scrap Wood Planks",
    bin: "wood",
    tip: "Lumber and wood scraps go to Wood & Construction / Bulk recycling—not blue bins.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9c7a16" stroke-width="2"><rect x="3" y="6" width="18" height="4" rx="1"/><rect x="3" y="14" width="18" height="4" rx="1"/></svg>`
  },
  {
    id: "wood-pallet",
    name: "Broken Wooden Pallet",
    bin: "wood",
    tip: "Wooden pallets are chipped into mulch or reused via Wood & Bulk drop-off.",
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9c7a16" stroke-width="2"><path d="M3 5h18M3 12h18M3 19h18"/><path d="M5 5v14M12 5v14M19 5v14"/></svg>`
  }
];

let score = 0;
let streak = 0;
let draggedItemId = null;
let selectedItemId = null;
let sortedCounts = {};
let popupTimer = null;

const itemsGrid = document.getElementById("items-grid");
const binsGrid = document.getElementById("bins-grid");
const scoreEl = document.getElementById("score");
const streakEl = document.getElementById("streak");
const remainingEl = document.getElementById("remaining");
const resetBtn = document.getElementById("reset-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const feedbackPopup = document.getElementById("feedback-popup");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackDetail = document.getElementById("feedback-detail");
const winModal = document.getElementById("win-modal");
const winSummary = document.getElementById("win-summary");

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function showFeedback(isCorrect, detailText) {
  feedbackPopup.classList.remove("correct", "wrong", "show");
  feedbackPopup.classList.add(isCorrect ? "correct" : "wrong");
  feedbackTitle.textContent = isCorrect ? "Correct!" : "Try again!";
  feedbackDetail.textContent = detailText;

  void feedbackPopup.offsetWidth;
  feedbackPopup.classList.add("show");

  clearTimeout(popupTimer);
  popupTimer = setTimeout(() => {
    feedbackPopup.classList.remove("show");
  }, 2400);
}

function updateStats() {
  const remaining = itemsGrid.children.length;
  scoreEl.textContent = score;
  streakEl.textContent = streak;
  remainingEl.textContent = remaining;

  BINS.forEach((bin) => {
    const countBadge = document.getElementById(`count-${bin.id}`);
    if (countBadge) {
      countBadge.textContent = `Sorted: ${sortedCounts[bin.id] || 0}`;
    }
  });

  if (remaining === 0) {
    winSummary.textContent = `You sorted all ${ITEMS.length} items with a final score of ${score}!`;
    winModal.hidden = false;
  }
}

function handleDropAttempt(itemId, targetBinId, binElement) {
  const item = ITEMS.find((entry) => entry.id === itemId);
  if (!item) return;

  if (item.bin === targetBinId) {
    score += 10;
    streak += 1;
    sortedCounts[targetBinId] = (sortedCounts[targetBinId] || 0) + 1;

    const itemCard = document.querySelector(`[data-item-id="${itemId}"]`);
    if (itemCard) itemCard.remove();

    selectedItemId = null;
    showFeedback(true, item.tip);
    updateStats();
  } else {
    streak = 0;
    score = Math.max(0, score - 2);
    updateStats();

    if (binElement) {
      binElement.classList.remove("shake");
      void binElement.offsetWidth;
      binElement.classList.add("shake");
    }

    const correctBin = BINS.find((b) => b.id === item.bin);
    showFeedback(
      false,
      `${item.name} doesn't go here. Hint: try the ${correctBin ? correctBin.name : "right bin"}!`
    );
  }
}

function renderBins() {
  binsGrid.innerHTML = "";

  BINS.forEach((bin) => {
    const card = document.createElement("div");
    card.className = `bin-card ${bin.theme}`;
    card.dataset.binId = bin.id;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `${bin.name}: ${bin.description}`);

    card.innerHTML = `
      <div class="bin-logo">${bin.logo}</div>
      <h3 class="bin-title">${bin.name}</h3>
      <p class="bin-desc">${bin.description}</p>
      <span class="bin-count" id="count-${bin.id}">Sorted: 0</span>
    `;

    card.addEventListener("dragover", (event) => {
      event.preventDefault();
      card.classList.add("drag-over");
    });

    card.addEventListener("dragleave", () => {
      card.classList.remove("drag-over");
    });

    card.addEventListener("drop", (event) => {
      event.preventDefault();
      card.classList.remove("drag-over");
      const droppedId = event.dataTransfer.getData("text/plain") || draggedItemId;
      handleDropAttempt(droppedId, bin.id, card);
    });

    card.addEventListener("click", () => {
      if (selectedItemId) {
        handleDropAttempt(selectedItemId, bin.id, card);
      }
    });

    card.addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && selectedItemId) {
        event.preventDefault();
        handleDropAttempt(selectedItemId, bin.id, card);
      }
    });

    binsGrid.appendChild(card);
  });
}

function renderItems() {
  itemsGrid.innerHTML = "";
  const shuffledItems = shuffle(ITEMS);

  shuffledItems.forEach((item) => {
    const el = document.createElement("div");
    el.className = "trash-item";
    el.draggable = true;
    el.dataset.itemId = item.id;
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");

    el.innerHTML = `
      <div class="item-icon">${item.icon}</div>
      <div class="item-name">${item.name}</div>
    `;

    el.addEventListener("dragstart", (event) => {
      draggedItemId = item.id;
      el.classList.add("dragging");
      event.dataTransfer.setData("text/plain", item.id);
    });

    el.addEventListener("dragend", () => {
      draggedItemId = null;
      el.classList.remove("dragging");
    });

    el.addEventListener("click", () => {
      document
        .querySelectorAll(".trash-item.selected")
        .forEach((node) => node.classList.remove("selected"));

      if (selectedItemId === item.id) {
        selectedItemId = null;
      } else {
        selectedItemId = item.id;
        el.classList.add("selected");
      }
    });

    itemsGrid.appendChild(el);
  });
}

function initGame() {
  score = 0;
  streak = 0;
  draggedItemId = null;
  selectedItemId = null;
  sortedCounts = {};
  winModal.hidden = true;
  feedbackPopup.classList.remove("show");

  renderBins();
  renderItems();
  updateStats();
}

resetBtn.addEventListener("click", initGame);
playAgainBtn.addEventListener("click", initGame);

initGame();