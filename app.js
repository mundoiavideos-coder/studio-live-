const fileInput = document.querySelector("#videoFiles");
const player = document.querySelector("#videoPlayer");
const emptyState = document.querySelector("#emptyState");
const preview = document.querySelector("#preview");
const playlistEl = document.querySelector("#playlist");
let files = [];
let urls = [];
let currentIndex = 0;
let loopAll = false;

function showMessage(message) {
  document.querySelector("#saveMessage").textContent = message;
}
function updatePlaylist() {
  document.querySelector("#videoCount").textContent = `${files.length} vídeo(s)`;
  playlistEl.replaceChildren();
  if (!files.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "Sua playlist está vazia.";
    playlistEl.append(empty);
    return;
  }
  files.forEach((file, index) => {
    const row = document.createElement("div");
    row.className = `track ${index === currentIndex ? "active" : ""}`;
    const number = document.createElement("span");
    number.className = "track-index";
    number.textContent = String(index + 1).padStart(2, "0");
    const name = document.createElement("span");
    name.className = "track-name";
    name.textContent = file.name;
    const play = document.createElement("button");
    play.textContent = "▶";
    play.title = "Reproduzir";
    play.addEventListener("click", () => loadVideo(index, true));
    const remove = document.createElement("button");
    remove.textContent = "✕";
    remove.title = "Remover";
    remove.addEventListener("click", () => removeVideo(index));
    row.append(number, name, play, remove);
    playlistEl.append(row);
  });
}
function loadVideo(index, autoplay = false) {
  if (!files.length) return;
  currentIndex = (index + files.length) % files.length;
  player.src = urls[currentIndex];
  player.hidden = false;
  emptyState.hidden = true;
  updatePlaylist();
  if (autoplay) player.play().catch(() => {});
}
function removeVideo(index) {
  URL.revokeObjectURL(urls[index]);
  files.splice(index, 1);
  urls.splice(index, 1);
  if (!files.length) {
    player.pause();
    player.removeAttribute("src");
    player.hidden = true;
    emptyState.hidden = false;
    currentIndex = 0;
  } else {
    currentIndex = Math.min(currentIndex, files.length - 1);
    loadVideo(currentIndex);
  }
  updatePlaylist();
}
fileInput.addEventListener("change", event => {
  const added = [...event.target.files];
  for (const file of added) {
    files.push(file);
    urls.push(URL.createObjectURL(file));
  }
  if (files.length && added.length) loadVideo(files.length - added.length, false);
  updatePlaylist();
  fileInput.value = "";
});
document.querySelector("#playBtn").addEventListener("click", () => player.play().catch(() => {}));
document.querySelector("#pauseBtn").addEventListener("click", () => player.pause());
document.querySelector("#loopBtn").addEventListener("click", event => {
  loopAll = !loopAll;
  player.loop = !loopAll;
  event.currentTarget.textContent = loopAll ? "↻ Repetir playlist: sim" : "↻ Repetir: não";
});
document.querySelector("#previousBtn").addEventListener("click", () => loadVideo(currentIndex - 1, true));
document.querySelector("#nextBtn").addEventListener("click", () => loadVideo(currentIndex + 1, true));
document.querySelector("#clearBtn").addEventListener("click", () => {
  urls.forEach(URL.revokeObjectURL);
  files = []; urls = []; currentIndex = 0;
  player.pause(); player.removeAttribute("src"); player.hidden = true; emptyState.hidden = false;
  updatePlaylist();
});
player.addEventListener("ended", () => {
  if (loopAll && files.length > 1) loadVideo(currentIndex + 1, true);
});
document.querySelector("#formatSelect").addEventListener("change", event => {
  const vertical = event.target.value === "vertical";
  preview.classList.toggle("vertical", vertical);
  preview.classList.toggle("horizontal", !vertical);
  document.querySelector("#formatLabel").textContent = vertical ? "9:16 · Vertical" : "16:9 · Horizontal";
});
document.querySelector("#verticalScene").addEventListener("click", () => {
  document.querySelector("#formatSelect").value = "vertical";
  document.querySelector("#formatSelect").dispatchEvent(new Event("change"));
});
document.querySelector("#horizontalScene").addEventListener("click", () => {
  document.querySelector("#formatSelect").value = "horizontal";
  document.querySelector("#formatSelect").dispatchEvent(new Event("change"));
});
document.querySelector("#toggleKeyBtn").addEventListener("click", event => {
  const key = document.querySelector("#streamKey");
  key.type = key.type === "password" ? "text" : "password";
  event.currentTarget.textContent = key.type === "password" ? "Mostrar chave" : "Ocultar chave";
});
document.querySelector("#saveDestinationBtn").addEventListener("click", () => {
  const server = document.querySelector("#rtmpServer").value.trim();
  const key = document.querySelector("#streamKey").value.trim();
  if (!server || !key) return showMessage("Preencha o servidor e a chave fornecidos pela plataforma.");
  if (!/^rtmps?:\\/\\//i.test(server)) return showMessage("O servidor deve começar com rtmp:// ou rtmps://.");
  showMessage("Dados preenchidos nesta sessão. Ainda não há transmissão nem armazenamento seguro.");
});
document.querySelector("#prepareBtn").addEventListener("click", () => {
  alert("Esta versão reproduz vídeos localmente. A transmissão real por RTMP ainda precisa ser desenvolvida no aplicativo desktop.");
});

// PWA install prompt
let installPrompt;
const installButton = document.querySelector("#installBtn");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault(); installPrompt = event; installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; installButton.hidden = true;
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
