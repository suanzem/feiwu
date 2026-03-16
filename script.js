const sects = ["剑", "丹", "符", "体", "阵"];
const talents = ["剑体", "丹体", "符体", "体体", "阵体"];

const state = {
  selectedSect: "",
  selectedTalent: "",
  hp: 100,
  cultivation: 0,
};

const screens = {
  start: document.getElementById("start-screen"),
  selection: document.getElementById("selection-screen"),
  game: document.getElementById("game-screen"),
};

const logBox = document.getElementById("log-box");
const confirmBtn = document.getElementById("confirm-btn");

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
}

function appendLog(message) {
  const line = document.createElement("div");
  line.className = "log-entry";
  line.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
  logBox.appendChild(line);
  logBox.scrollTop = logBox.scrollHeight;
}

function renderChoices(containerId, choices, type) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.className = "choice";
    btn.addEventListener("click", () => {
      if (type === "sect") {
        state.selectedSect = choice;
      } else {
        state.selectedTalent = choice;
      }

      [...container.querySelectorAll("button")].forEach((el) => el.classList.remove("selected"));
      btn.classList.add("selected");
      confirmBtn.disabled = !(state.selectedSect && state.selectedTalent);
    });

    container.appendChild(btn);
  });
}

function startGame() {
  document.getElementById("chosen-sect").textContent = state.selectedSect;
  document.getElementById("chosen-talent").textContent = state.selectedTalent;
  showScreen("game");

  appendLog(`你加入了 ${state.selectedSect} 宗，并觉醒天赋 ${state.selectedTalent}。`);
  appendLog("你开始了修仙之路。");
}

document.getElementById("start-btn").addEventListener("click", () => {
  showScreen("selection");
});

document.getElementById("quit-btn").addEventListener("click", () => {
  const leave = window.confirm("确定要退出游戏吗？");
  if (leave) {
    window.close();
    alert("浏览器通常会阻止页面主动关闭，请直接关闭标签页。再会，修士！");
  }
});

confirmBtn.addEventListener("click", startGame);

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    state.cultivation += 5;
    document.getElementById("player-cultivation").textContent = state.cultivation;
    appendLog(`你查看了${action}，修为 +5。`);
  });
});

renderChoices("sect-options", sects, "sect");
renderChoices("talent-options", talents, "talent");
