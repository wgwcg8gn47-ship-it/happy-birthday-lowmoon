let readLetters = new Set();
let finalUnlocked = false;
let secretUnlocked = false;
let currentMode = "normal";

document.getElementById("name").textContent = birthdayPerson;

document.querySelectorAll("img").forEach(img => {
  img.onerror = () => img.style.display = "none";
});

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function startJourney() {

  const status = document.getElementById("flightStatus");
  status.textContent = "BOARDING...";
  await sleep(800);
  status.textContent = "GATE CLOSED";
  await sleep(800);
  status.textContent = "DEPARTED";

  document.body.classList.add("flight-started");
  toast("활주로 진입 중...");

  await sleep(1800);
  toast("MOON AIR 0629 이륙합니다.");

  await sleep(3600);
  document.getElementById("airport").classList.remove("active");

  await showStory([
    "구름층 통과.",
    "밤하늘 진입.",
    "보름달 확인 완료.",
    "달 우체국 착륙을 준비합니다."
  ]);

  document.getElementById("postoffice").classList.remove("hidden");
  await sleep(900);
  document.getElementById("rabbit").classList.remove("hidden");

  await showStory([
    "달토끼: 배송 기다리고 있었습니다.",
    "오늘 도착한 편지가 있습니다.",
    "하나씩 열람해 주세요."
  ]);

  document.getElementById("postOfficeScene").classList.add("active");
  renderMailbox();
  updateProgress();
}

async function bootSequence() {
  const overlay = document.createElement("div");
  overlay.className = "boot-overlay";
  overlay.innerHTML = `<div class="boot-box" id="bootBox"></div>`;
  document.body.appendChild(overlay);

  const lines = [
    "MOON AIR SYSTEM INITIALIZING...",
    `Passenger Found : ${birthdayPerson}`,
    "Flight : MA0629",
    "Seat : 29A / Window",
    "Boarding : 20:30",
    "READY."
  ];

  const box = document.getElementById("bootBox");

  // 5초 뒤 강제 종료(혹시 멈출 경우 대비)
  const forceClose = setTimeout(() => {
    if (overlay.parentNode) overlay.remove();
  }, 5000);

  for (const line of lines) {
    box.innerHTML += line + "<br>";
    await sleep(250);
  }

  await sleep(400);

  clearTimeout(forceClose);

  if (overlay.parentNode) {
    overlay.remove();
  }
}
  overlay.remove();


function renderMailbox() {
  const mailbox = document.getElementById("mailbox");
  mailbox.innerHTML = "";

  letters.forEach((letter, index) => {
    const card = document.createElement("div");
    card.className = "card" + (readLetters.has(index) ? " read" : "");
    card.innerHTML = `
      <b>From. ${letter.from}</b>
      <p>${readLetters.has(index) ? "읽음 완료" : "달 경유 편지 도착"}</p>
    `;
    card.onclick = () => openLetter(index, "normal");
    mailbox.appendChild(card);
  });

  const finalCard = document.createElement("div");
  finalCard.className = "card" + (finalUnlocked ? "" : " locked");
  finalCard.innerHTML = `
    <b>From. ${finalLetter.from}</b>
    <p>${finalUnlocked ? "낮에 뜨는 마지막 편지" : "모든 편지를 읽으면 해금"}</p>
  `;
  finalCard.onclick = () => {
    if (finalUnlocked) openLetter(null, "final");
    else toast("아직 잠겨 있습니다.");
  };
  mailbox.appendChild(finalCard);

  if (secretUnlocked) {
    const secretCard = document.createElement("div");
    secretCard.className = "card";
    secretCard.innerHTML = `
      <b>From. ${secretFinalLetter.from}</b>
      <p>누락된 찐 마지막 편지</p>
    `;
    secretCard.onclick = () => openLetter(null, "secret");
    mailbox.appendChild(secretCard);
  }
}

function openLetter(index, mode) {
  currentMode = mode;

  const data =
    mode === "final" ? finalLetter :
    mode === "secret" ? secretFinalLetter :
    letters[index];

  document.getElementById("letterTitle").textContent =
    mode === "final" ? `낮에 뜨는 마지막 편지 - From. ${data.from}` :
    mode === "secret" ? `누락된 찐 마지막 편지 - From. ${data.from}` :
    `From. ${data.from}`;

  document.getElementById("letterText").textContent = data.text;
  document.getElementById("letterModal").classList.remove("hidden");

  if (mode === "normal") {
    readLetters.add(index);
    updateProgress();

    if (readLetters.size === letters.length && !finalUnlocked) {
      finalUnlocked = true;
      setTimeout(playSkyChange, 600);
    }

    renderMailbox();
  }
}

function closeLetter() {
  document.getElementById("letterModal").classList.add("hidden");

  if (currentMode === "final") showEndingThenSecret();
  if (currentMode === "secret") showRealFinalEnding();
}

async function playSkyChange() {
  await showStory([
    "모든 일반 편지 열람 완료.",
    "Moon Post Office 업무 종료 중...",
    "달의 근무 시간이 끝났습니다.",
    "..."
  ]);

  document.body.classList.remove("night-mode");
  document.body.classList.add("dawn-mode");

  await sleep(3800);

  await showStory([
    "오류.",
    "달이 퇴근하지 않았습니다.",
    "사유: 이낮달",
    "하늘을 천천히 낮으로 변경합니다."
  ], "dawn");

  document.body.classList.remove("dawn-mode");
  document.body.classList.add("day-mode");

  document.getElementById("fullMoon").classList.add("hidden");
  document.getElementById("crescentMoon").classList.remove("hidden");

  await showStory([
    "낮하늘 전환 완료.",
    "낮에도 달은 떠 있습니다.",
    "낮에 뜨는 마지막 편지가 도착했습니다."
  ], "day");

  renderMailbox();
}

async function showEndingThenSecret() {
  const ending = document.getElementById("ending");
  ending.classList.remove("hidden");
  document.getElementById("endingTitle").textContent = "HAPPY BIRTHDAY";
  document.getElementById("endingText").textContent = "모든 편지 배송 완료... 인 줄 알았죠?";
  document.getElementById("endingSub").textContent = "";
 await makeMeteorShower(24);

  await sleep(2600);
  toast("어…?");
  await sleep(2200);
  toast("배송 목록을 다시 확인하는 중...");
  await sleep(2400);
  toast("누락된 배송물이 감지되었습니다.");

  await sleep(2500);
  ending.classList.add("hidden");
  secretUnlocked = true;
  renderMailbox();

  await showStory([
    "달토끼: 앗.",
    "이 편지를 깜빡했습니다.",
    "진짜 마지막 편지입니다."
  ], "day");
}

async function showRealFinalEnding() {
  const system = document.createElement("div");
  system.className = "final-system";

  const box = document.createElement("div");
  box.className = "final-box";
  system.appendChild(box);
  document.body.appendChild(system);

  const lines = [
    "MOON AIR SYSTEM",
    "Flight MA0629",
    "Status : Completed",
    "Passenger Happiness...",
    "Delivered.",
    "",
    "Moon Post Office",
    "Delivery Log #0629",
    "Complete."
  ];

  for (const line of lines) {
    box.innerHTML += line + "<br>";
    await sleep(line === "" ? 500 : 700);
  }

  await sleep(1400);
  system.remove();

  const board = document.createElement("div");
  board.className = "final-board";
  board.innerHTML = `
    <div class="board-inner">
      <h1>ARRIVED</h1>
      <p>HOME</p>
    </div>
  `;
  document.body.appendChild(board);

  await sleep(3500);

  board.querySelector(".board-inner").innerHTML = `
    <h1>THANK YOU</h1>
    <p>FOR FLYING</p>
    <p>MOON AIR</p>
  `;

  await sleep(3500);

  board.querySelector(".board-inner").innerHTML = `
    <h1>HAPPY BIRTHDAY</h1>
    <p>${birthdayPerson}</p>
    <p class="final-small">오늘의 비행이 오래 기억에 남기를.</p>
  `;

  await makeMeteorShower(38);

  await sleep(4200);

  board.querySelector(".board-inner").innerHTML = `
    <h1>Next Flight</h1>
    <p>Forever.</p>
  `;
}

function updateProgress() {
  const total = letters.length;
  const now = readLetters.size;
  document.getElementById("progressText").textContent = `${now} / ${total} 통 읽음`;
  document.getElementById("barFill").style.width = `${(now / total) * 100}%`;
}

async function showStory(lines, mode = "night") {
  const overlay = document.createElement("div");
  overlay.className = `story-overlay ${mode}`;

  const box = document.createElement("div");
  box.className = "story-box";
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  for (const line of lines) {
    const p = document.createElement("p");
    p.className = "story-line";
    p.textContent = line;
    box.appendChild(p);
    await sleep(850);
  }

  await sleep(700);
  overlay.style.opacity = "0";
  await sleep(1000);
  overlay.remove();
}

function makeStars() {
  const stars = document.getElementById("stars");
  stars.innerHTML = "";

  for (let i = 0; i < 150; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 2.5 + "s";
    stars.appendChild(star);
  }
}

async function makeMeteorShower(count = 35) {
  const hero = document.createElement("div");
  hero.className = "meteor hero";
  hero.style.left = "82vw";
  hero.style.top = "6vh";
  document.body.appendChild(hero);
  setTimeout(() => hero.remove(), 2600);

  await sleep(900);

  for (let i = 0; i < count; i++) {
    const meteor = document.createElement("div");
    meteor.className = "meteor";
    meteor.style.left = (45 + Math.random() * 60) + "vw";
    meteor.style.top = (-180 + Math.random() * 240) + "px";
    meteor.style.animationDelay = (Math.random() * 1.6) + "s";
    document.body.appendChild(meteor);
    setTimeout(() => meteor.remove(), 3200);
    await sleep(90);
  }
}

function toast(message) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1800);
}

makeStars();
document.body.classList.add("ready");