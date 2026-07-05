const drinks = [
  { brand: "瑞幸", name: "抹茶瑞纳冰" },
  { brand: "瑞幸", name: "抹茶拿铁" },
  { brand: "瑞幸", name: "陨石抹茶拿铁" },
  { brand: "瑞幸", name: "抹茶好喝椰" },
  { brand: "瑞幸", name: "茉莉抹茶拿铁" },
  { brand: "瑞幸", name: "抹茶奶油冰吸生椰" },
  { brand: "古茗", name: "云雾栀子青抹" },
  { brand: "古茗", name: "抹茶椰乳" },
  { brand: "古茗", name: "抹茶巴斯克" },
  { brand: "古茗", name: "芝士抹茶" },
  { brand: "古茗", name: "抹茶鲜牛乳" },
  { brand: "茶百道", name: "抹茶奶布丁" },
  { brand: "茶百道", name: "豆乳玉麒麟抹茶" },
  { brand: "茶百道", name: "抹茶红豆麻薯" },
  { brand: "茶百道", name: "抹茶生椰" },
  { brand: "茶百道", name: "抹茶拿铁" },
  { brand: "一点点", name: "抹茶拿铁" },
  { brand: "一点点", name: "抹茶奶绿" },
  { brand: "一点点", name: "抹茶玛奇朵" },
  { brand: "一点点", name: "红豆抹茶拿铁" },
  { brand: "一点点", name: "波霸抹茶奶绿" },
  { brand: "茉莉奶白", name: "茉莉雪芽抹茶" },
  { brand: "茉莉奶白", name: "抹茶白兰" },
  { brand: "茉莉奶白", name: "抹茶生椰白兰" },
  { brand: "茉莉奶白", name: "抹茶云顶奶白" },
  { brand: "茉莉奶白", name: "抹茶鲜奶" },
  { brand: "沪上阿姨", name: "抹茶茉莉奶芙" },
  { brand: "沪上阿姨", name: "抹茶椰椰" },
  { brand: "沪上阿姨", name: "抹茶红豆麻薯" },
  { brand: "沪上阿姨", name: "抹茶鲜奶" },
  { brand: "沪上阿姨", name: "抹茶奶绿" },
  { brand: "星巴克", name: "抹茶拿铁" },
  { brand: "星巴克", name: "冰抹茶拿铁" },
  { brand: "星巴克", name: "抹茶星冰乐" },
  { brand: "星巴克", name: "抹茶可可碎片星冰乐" },
  { brand: "星巴克", name: "抹茶绵云冷萃" },
  { brand: "奈雪的茶", name: "霸气抹茶草莓" },
  { brand: "奈雪的茶", name: "抹茶宝藏茶" },
  { brand: "奈雪的茶", name: "抹茶生椰斑斓" },
  { brand: "奈雪的茶", name: "抹茶酸奶昔" },
  { brand: "奈雪的茶", name: "抹茶奶茶" },
];

const brandColors = {
  瑞幸: "#86b84e",
  古茗: "#6f9f48",
  茶百道: "#8fbf58",
  一点点: "#769452",
  茉莉奶白: "#9dbf66",
  沪上阿姨: "#6ea56d",
  星巴克: "#4e8b67",
  奈雪的茶: "#b6a65b",
};

const wheel = document.querySelector("#wheel");
const ctx = wheel.getContext("2d");
const spinButton = document.querySelector("#spinButton");
const roundTitle = document.querySelector("#roundTitle");
const roundSubtitle = document.querySelector("#roundSubtitle");
const drinkList = document.querySelector("#drinkList");
const brandFilters = document.querySelector("#brandFilters");
const drinkCount = document.querySelector("#drinkCount");

const brands = ["全部", ...new Set(drinks.map((drink) => drink.brand))];
const pointerAngle = -Math.PI / 2;
let activeBrand = "全部";
let currentRotation = 0;
let isSpinning = false;

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

function normalizeAngle(angle) {
  const circle = Math.PI * 2;
  return ((angle % circle) + circle) % circle;
}

function drawWheel(rotation = currentRotation) {
  const size = wheel.width;
  const center = size / 2;
  const radius = center - 22;
  const innerRadius = radius * 0.16;
  const slice = (Math.PI * 2) / drinks.length;
  const isNarrow = window.innerWidth < 520;

  ctx.clearRect(0, 0, size, size);

  drinks.forEach((drink, index) => {
    const start = rotation + index * slice;
    const end = start + slice;
    const mid = start + slice / 2;

    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = brandColors[drink.brand] || "#7fa755";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.86)";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(mid);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "white";
    ctx.font = `700 ${isNarrow ? 19 : 21}px Microsoft YaHei, sans-serif`;
    ctx.shadowColor = "rgba(25, 40, 25, 0.24)";
    ctx.shadowBlur = 4;
    ctx.fillText(`${drink.brand} · ${drink.name}`, radius - 28, 0, radius * 0.74);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(center, center, radius + 7, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(49, 86, 58, 0.16)";
  ctx.lineWidth = 12;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(center, center, innerRadius + 24, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();
  ctx.strokeStyle = "#2798cf";
  ctx.setLineDash([12, 7]);
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#1a8fcd";
  ctx.font = "900 46px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("GO", center, center + 2);
}

function renderFilters() {
  brandFilters.innerHTML = "";
  brands.forEach((brand) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-button${brand === activeBrand ? " is-active" : ""}`;
    button.textContent = brand;
    button.addEventListener("click", () => {
      activeBrand = brand;
      renderFilters();
      renderDrinkList();
    });
    brandFilters.appendChild(button);
  });
}

function renderDrinkList() {
  const visibleDrinks =
    activeBrand === "全部"
      ? drinks
      : drinks.filter((drink) => drink.brand === activeBrand);

  drinkCount.textContent = `${visibleDrinks.length}`;
  drinkList.innerHTML = "";

  visibleDrinks.forEach((drink) => {
    const item = document.createElement("article");
    item.className = "drink-item";
    item.style.borderColor = brandColors[drink.brand] || "#79a94a";
    item.innerHTML = `
      <span class="drink-brand">${drink.brand}</span>
      <span class="drink-name">${drink.name}</span>
    `;
    drinkList.appendChild(item);
  });
}

function spin() {
  if (isSpinning) return;

  isSpinning = true;
  spinButton.disabled = true;
  roundTitle.textContent = "转一下";
  roundSubtitle.textContent = " ";

  const selectedIndex = Math.floor(Math.random() * drinks.length);
  const selectedDrink = drinks[selectedIndex];
  const slice = (Math.PI * 2) / drinks.length;
  const sliceCenter = selectedIndex * slice + slice / 2;
  const current = normalizeAngle(currentRotation);
  const desired = normalizeAngle(pointerAngle - sliceCenter);
  const extraTurns = 6 + Math.floor(Math.random() * 3);
  const delta = normalizeAngle(desired - current) + extraTurns * Math.PI * 2;
  const startRotation = currentRotation;
  const targetRotation = startRotation + delta;
  const duration = 4300;
  const startTime = performance.now();

  function animate(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    currentRotation = startRotation + (targetRotation - startRotation) * easeOutCubic(progress);
    drawWheel(currentRotation);

    if (progress < 1) {
      requestAnimationFrame(animate);
      return;
    }

    currentRotation = targetRotation;
    drawWheel(currentRotation);
    roundTitle.textContent = selectedDrink.name;
    roundSubtitle.textContent = selectedDrink.brand;
    spinButton.disabled = false;
    isSpinning = false;
  }

  requestAnimationFrame(animate);
}

spinButton.addEventListener("click", spin);
window.addEventListener("resize", () => drawWheel());
renderFilters();
renderDrinkList();
drawWheel();
