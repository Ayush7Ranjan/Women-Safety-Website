const API_BASE = "";

function getToken() {
  return localStorage.getItem("surakshaToken");
}

function getAdminToken() {
  return localStorage.getItem("surakshaAdminToken");
}

function getUser() {
  const saved = localStorage.getItem("surakshaUser");
  return saved ? JSON.parse(saved) : null;
}

function showMessage(id, text, type = "success") {
  const box = document.getElementById(id);
  if (!box) return;
  box.textContent = text;
  box.className = `message-box show ${type}`;
}

async function apiRequest(url, options = {}, admin = false) {
  const token = admin ? getAdminToken() : getToken();
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE}${url}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}

function requireUser() {
  if (!getToken()) location.href = "login.html";
}

function requireAdmin() {
  if (!getAdminToken()) location.href = "admin-login.html";
}

function logout() {
  localStorage.removeItem("surakshaToken");
  localStorage.removeItem("surakshaUser");
  location.href = "login.html";
}

function adminLogout() {
  localStorage.removeItem("surakshaAdminToken");
  location.href = "admin-login.html";
}

function formatDate(value) {
  return new Date(value).toLocaleString();
}

function getLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve(pos.coords),
      () => reject(new Error("Location permission denied")),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

function startFakeCall(messageId = "homeMessage") {
  showMessage(messageId, "Fake call will appear in 3 seconds.", "success");
  setTimeout(() => {
    const popup = document.getElementById("fakeCallPopup");
    if (popup) popup.classList.add("show");
  }, 3000);
}

function endFakeCall() {
  const popup = document.getElementById("fakeCallPopup");
  if (popup) popup.classList.remove("show");
}

async function sendSOS(messageId = "sosMessage") {
  try {
    showMessage(messageId, "Getting your live location...", "success");
    const coords = await getLocation();
    const data = await apiRequest("/api/sos", {
      method: "POST",
      body: JSON.stringify({
        latitude: coords.latitude,
        longitude: coords.longitude,
        address: "Captured from browser location"
      })
    });
    showMessage(messageId, data.message, "success");
    if (typeof loadSOSHistory === "function") loadSOSHistory();
  } catch (error) {
    showMessage(messageId, error.message, "error");
  }
}

function startCountdown(seconds = 5) {
  const display = document.getElementById("countdownText");
  let left = seconds;
  display.textContent = `Sending SOS in ${left} seconds...`;
  const timer = setInterval(() => {
    left -= 1;
    display.textContent = `Sending SOS in ${left} seconds...`;
    if (left <= 0) {
      clearInterval(timer);
      display.textContent = "";
      sendSOS();
    }
  }, 1000);
}

function startVoiceSOS() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showMessage("sosMessage", "Voice SOS is not supported in this browser.", "error");
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.lang = "en-US";
  recognition.onresult = (event) => {
    const text = event.results[event.results.length - 1][0].transcript.toLowerCase();
    if (text.includes("help") || text.includes("sos") || text.includes("emergency")) {
      startCountdown(3);
    }
  };
  recognition.start();
  showMessage("sosMessage", "Voice SOS listening. Say help, SOS, or emergency.", "success");
}

let mediaRecorder;
let mediaChunks = [];
let mediaStream;

async function toggleRecording() {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    return;
  }
  try {
    mediaChunks = [];
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
    mediaRecorder = new MediaRecorder(mediaStream);
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size) mediaChunks.push(event.data);
    };
    mediaRecorder.onstop = () => {
      const blob = new Blob(mediaChunks, { type: "video/webm" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `suraksha-recording-${Date.now()}.webm`;
      link.click();
      mediaStream.getTracks().forEach((track) => track.stop());
      showMessage("sosMessage", "Recording saved to your device.", "success");
    };
    mediaRecorder.start();
    showMessage("sosMessage", "Recording started. Click recording again to stop.", "success");
  } catch (error) {
    showMessage("sosMessage", "Camera or microphone permission denied.", "error");
  }
}

document.addEventListener("click", (event) => {
  if (event.target.matches("[data-logout]")) logout();
  if (event.target.matches("[data-admin-logout]")) adminLogout();
});

document.getElementById("quickSosBtn")?.addEventListener("click", () => {
  if (getToken()) location.href = "pages/sos.html";
  else location.href = "pages/login.html";
});

document.getElementById("homeFakeCall")?.addEventListener("click", () => startFakeCall());
document.getElementById("homeVoiceSos")?.addEventListener("click", () => {
  showMessage("homeMessage", "Login first, then use Voice SOS from the SOS page.", "success");
});
document.getElementById("endFakeCall")?.addEventListener("click", endFakeCall);
