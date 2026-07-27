const transcript = document.querySelector("#transcript");
const recordButton = document.querySelector("#recordButton");
const recordLabel = document.querySelector("#recordLabel");
const status = document.querySelector("#status");
const copyButton = document.querySelector("#copyButton");
const docButton = document.querySelector("#docButton");
const pdfButton = document.querySelector("#pdfButton");
const clearButton = document.querySelector("#clearButton");
const fontSelector = document.querySelector("#fontSelector");
const toast = document.querySelector("#toast");
const compatibilityNote = document.querySelector("#compatibilityNote");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let isListening = false;
let finalTranscript = "";
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function setListening(listening) {
  isListening = listening;
  recordButton.classList.toggle("recording", listening);
  status.classList.toggle("listening", listening);
  recordLabel.textContent = listening ? "Stop listening" : "Start speaking";
  status.lastChild.textContent = listening ? " Listening in Punjabi…" : " Ready to listen";
}

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "pa-IN";
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.addEventListener("start", () => setListening(true));

  recognition.addEventListener("result", (event) => {
    let interimTranscript = "";

    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const words = event.results[index][0].transcript;
      if (event.results[index].isFinal) {
        finalTranscript += `${words.trim()} `;
      } else {
        interimTranscript += words;
      }
    }

    transcript.value = `${finalTranscript}${interimTranscript}`.trimStart();
  });

  recognition.addEventListener("end", () => {
    setListening(false);
    finalTranscript = transcript.value.trim() ? `${transcript.value.trim()} ` : "";
  });

  recognition.addEventListener("error", (event) => {
    const messages = {
      "not-allowed": "Microphone permission was denied.",
      "audio-capture": "No working microphone was found.",
      "no-speech": "No speech was detected. Please try again.",
      network: "Speech service is unavailable. Check your connection."
    };
    showToast(messages[event.error] || "Speech recognition could not start.");
    setListening(false);
  });
} else {
  recordButton.disabled = true;
  recordButton.style.opacity = ".55";
  compatibilityNote.textContent =
    "Live speech recognition is not supported in this browser. Please open this page in the latest Chrome or Edge.";
  status.lastChild.textContent = " Browser not supported";
}

recordButton.addEventListener("click", () => {
  if (!recognition) return;

  if (isListening) {
    recognition.stop();
  } else {
    finalTranscript = transcript.value.trim() ? `${transcript.value.trim()} ` : "";
    try {
      recognition.start();
    } catch {
      showToast("Microphone is already starting. Please wait.");
    }
  }
});

transcript.addEventListener("input", () => {
  if (!isListening) {
    finalTranscript = transcript.value.trim() ? `${transcript.value.trim()} ` : "";
  }
});

copyButton.addEventListener("click", async () => {
  if (!transcript.value.trim()) {
    showToast("There is no transcript to copy.");
    return;
  }

  try {
    await navigator.clipboard.writeText(transcript.value);
    showToast("Punjabi transcript copied.");
  } catch {
    transcript.select();
    document.execCommand("copy");
    showToast("Punjabi transcript copied.");
  }
});

fontSelector.addEventListener("change", () => {
  transcript.style.fontFamily = fontSelector.value;
  showToast(`Font changed to ${fontSelector.options[fontSelector.selectedIndex].text}.`);
});

function transcriptFileName(extension) {
  return `punjabi-transcript-${new Date().toISOString().slice(0, 10)}.${extension}`;
}

docButton.addEventListener("click", () => {
  if (!transcript.value.trim()) {
    showToast("There is no transcript to download.");
    return;
  }

  const safeText = transcript.value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\n", "<br>");
  const documentHtml = `<!doctype html><html><head><meta charset="UTF-8"></head><body><div style="font-family:${fontSelector.value};font-size:16pt;line-height:1.8">${safeText}</div></body></html>`;
  const file = new Blob(["\uFEFF", documentHtml], { type: "application/msword;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = transcriptFileName("doc");
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Word document downloaded.");
});

pdfButton.addEventListener("click", async () => {
  if (!transcript.value.trim()) {
    showToast("There is no transcript to download.");
    return;
  }
  if (typeof window.html2pdf !== "function") {
    showToast("PDF service is still loading. Please try again.");
    return;
  }

  const exportPage = document.createElement("div");
  exportPage.lang = "pa";
  exportPage.style.cssText = `padding:32px;color:#20201d;background:#fff;font-family:${fontSelector.value};font-size:17px;line-height:1.9;white-space:pre-wrap`;
  exportPage.textContent = transcript.value;
  document.body.appendChild(exportPage);

  try {
    await window
      .html2pdf()
      .set({
        margin: 0.6,
        filename: transcriptFileName("pdf"),
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
      })
      .from(exportPage)
      .save();
    showToast("PDF downloaded.");
  } catch {
    showToast("PDF could not be created. Please try again.");
  } finally {
    exportPage.remove();
  }
});

clearButton.addEventListener("click", () => {
  if (isListening) recognition.stop();
  transcript.value = "";
  finalTranscript = "";
  transcript.focus();
  showToast("Transcript cleared.");
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll(".accordion details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".accordion details").forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const cookieBanner = document.querySelector("#cookieBanner");
const acceptCookies = document.querySelector("#acceptCookies");
if (cookieBanner && !localStorage.getItem("cookieNoticeAccepted")) {
  cookieBanner.classList.add("show");
}
acceptCookies?.addEventListener("click", () => {
  localStorage.setItem("cookieNoticeAccepted", "true");
  cookieBanner.classList.remove("show");
});
