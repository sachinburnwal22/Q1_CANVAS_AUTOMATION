const canvas = document.getElementById("marketCanvas");
const ctx = canvas.getContext("2d");

const statusBox = document.getElementById("status");
const errorBoundary = document.getElementById("errorBoundary");

let activeCell = null;
let balance = 1000;

const grid = [
  { id: "A1", x: 80, y: 80, w: 100, h: 70 },
  { id: "A2", x: 250, y: 80, w: 100, h: 70 },
  { id: "A3", x: 420, y: 80, w: 100, h: 70 },
];

function drawLoadingState() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#777777";
  grid.forEach((cell) => {
    ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
  });

  ctx.fillStyle = "white";
  ctx.font = "18px Arial";
  ctx.fillText("Canvas waiting for streaming state...", 150, 250);
}

function drawActiveState() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  grid.forEach((cell) => {
    ctx.fillStyle = activeCell === cell.id ? "#00ff00" : "#777777";
    ctx.fillRect(cell.x, cell.y, cell.w, cell.h);

    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText(cell.id, cell.x + 35, cell.y + 42);
  });

  ctx.fillStyle = "white";
  ctx.font = "18px Arial";
  ctx.fillText(`Balance: ${balance}`, 230, 250);
}

function validateState(data) {
  if (
    typeof data.balance !== "number" ||
    !Number.isFinite(data.balance) ||
    !Number.isInteger(data.balance)
  ) {
    errorBoundary.textContent =
      "STRUCTURED_EXCEPTION_BOUNDARY: Corrupted balance rejected";
    statusBox.textContent = "Corrupted stream detected";
    return false;
  }

  return true;
}

drawLoadingState();

const socket = new WebSocket("ws://localhost:4001");

socket.onopen = () => {
  statusBox.textContent = "WebSocket connected. Waiting for data...";
};

socket.onmessage = (event) => {
  const data = JSON.parse(event.data);

  if (!validateState(data)) {
    return;
  }

  activeCell = data.activeCell;
  balance = data.balance;

  statusBox.textContent = `Active canvas cell received: ${activeCell}`;
  drawActiveState();
};

canvas.addEventListener("click", (event) => {
  const rect = canvas.getBoundingClientRect();

  const clickX = event.clientX - rect.left;
  const clickY = event.clientY - rect.top;

  const clicked = grid.find(
    (cell) =>
      clickX >= cell.x &&
      clickX <= cell.x + cell.w &&
      clickY >= cell.y &&
      clickY <= cell.y + cell.h,
  );

  if (clicked) {
    statusBox.textContent = `Clicked active cell: ${clicked.id}`;
  }
});
