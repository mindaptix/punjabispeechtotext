import Script from "next/script";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useToast } from "./Toast";

// Minimal typing for the Web Speech API, which TypeScript's DOM library does not include.
type Recognition = EventTarget & {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
};
type RecognitionResultEvent = Event & {
  resultIndex: number;
  results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  html2pdf?: () => any;
};

export type ConverterConfig = {
  languageName: string;
  /** BCP 47 tag for the textarea, e.g. "pa". */
  lang: string;
  /** Locale passed to the browser's speech recognition, e.g. "pa-IN". */
  speechLanguage: string;
  direction: "ltr" | "rtl";
  filePrefix: string;
  fonts: { label: string; value: string }[];
  placeholder: string;
  textareaStyle?: CSSProperties;
  showButtonIcons?: boolean;
  note: ReactNode;
  messages: {
    start: string;
    unsupported: string;
    alreadyStarting: string;
    copied: string;
    nothingToCopy: string;
    nothingToDownload: string;
    cleared: string;
    pdfFailed: string;
    errors: Record<string, string>;
  };
};

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
  </svg>
);

export default function Converter({ config }: { config: ConverterConfig }) {
  const { languageName, messages, showButtonIcons: icons = false } = config;
  const showToast = useToast();
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const [font, setFont] = useState<string | null>(null);

  const transcript = useRef<HTMLTextAreaElement>(null);
  const fontSelector = useRef<HTMLSelectElement>(null);
  const recognition = useRef<Recognition | null>(null);
  const isListening = useRef(false);
  const finalTranscript = useRef("");

  const text = () => transcript.current!.value;
  const syncFinalTranscript = () => {
    finalTranscript.current = text().trim() ? `${text().trim()} ` : "";
  };

  useEffect(() => {
    const speechWindow = window as SpeechWindow;
    const SpeechRecognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    const instance = new SpeechRecognition();
    instance.lang = config.speechLanguage;
    instance.continuous = true;
    instance.interimResults = true;

    const update = (value: boolean) => {
      isListening.current = value;
      setListening(value);
    };
    const listeners = new AbortController();
    const { signal } = listeners;

    instance.addEventListener("start", () => update(true), { signal });
    instance.addEventListener(
      "result",
      (event) => {
        const { resultIndex, results } = event as RecognitionResultEvent;
        let interim = "";
        for (let index = resultIndex; index < results.length; index += 1) {
          const words = results[index][0].transcript;
          if (results[index].isFinal) finalTranscript.current += `${words.trim()} `;
          else interim += words;
        }
        transcript.current!.value = `${finalTranscript.current}${interim}`.trimStart();
      },
      { signal },
    );
    instance.addEventListener(
      "end",
      () => {
        update(false);
        syncFinalTranscript();
      },
      { signal },
    );
    instance.addEventListener(
      "error",
      (event) => {
        const code = (event as Event & { error: string }).error;
        showToast(messages.errors[code] || "Speech recognition could not start.");
        update(false);
      },
      { signal },
    );

    recognition.current = instance;
    return () => {
      listeners.abort();
      instance.abort();
      recognition.current = null;
    };
  }, [config, messages, showToast]);

  useEffect(() => {
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      if (transcript.current?.value.trim()) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, []);

  function toggleRecording() {
    if (!recognition.current) return;
    if (isListening.current) {
      recognition.current.stop();
      return;
    }
    syncFinalTranscript();
    try {
      recognition.current.start();
    } catch {
      showToast(messages.alreadyStarting);
    }
  }

  function changeFont() {
    const select = fontSelector.current!;
    setFont(select.value);
    showToast(`Font changed to ${select.options[select.selectedIndex].text}.`);
  }

  async function copy() {
    if (!text().trim()) return showToast(messages.nothingToCopy);
    try {
      await navigator.clipboard.writeText(text());
    } catch {
      transcript.current!.select();
      document.execCommand("copy");
    }
    showToast(messages.copied);
  }

  const fileName = (extension: string) =>
    `${config.filePrefix}-${new Date().toISOString().slice(0, 10)}.${extension}`;

  function downloadDoc() {
    if (!text().trim()) return showToast(messages.nothingToDownload);
    const safeText = text()
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll("\n", "<br>");
    const html = `<!doctype html><html><head><meta charset="UTF-8"></head><body dir="${config.direction}"><div style="font-family:${fontSelector.current!.value};font-size:16pt;line-height:1.8">${safeText}</div></body></html>`;
    const url = URL.createObjectURL(new Blob(["\uFEFF", html], { type: "application/msword;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName("doc");
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Word document downloaded.");
  }

  async function downloadPdf() {
    if (!text().trim()) return showToast(messages.nothingToDownload);
    const { html2pdf } = window as SpeechWindow;
    if (typeof html2pdf !== "function") return showToast("PDF service is still loading. Please try again.");

    const page = document.createElement("div");
    page.lang = config.lang;
    page.dir = config.direction;
    page.style.cssText = `padding:32px;color:#20201d;background:#fff;font-family:${fontSelector.current!.value};font-size:17px;line-height:1.9;white-space:pre-wrap`;
    page.textContent = text();
    document.body.appendChild(page);
    try {
      await html2pdf()
        .set({
          margin: 0.6,
          filename: fileName("pdf"),
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
        })
        .from(page)
        .save();
      showToast("PDF downloaded.");
    } catch {
      showToast(messages.pdfFailed);
    } finally {
      page.remove();
    }
  }

  function clear() {
    if (isListening.current) recognition.current?.stop();
    transcript.current!.value = "";
    finalTranscript.current = "";
    transcript.current!.focus();
    showToast(messages.cleared);
  }

  let statusText = " Ready to listen";
  if (!supported) statusText = " Browser not supported";
  else if (listening) statusText = ` Listening in ${languageName}…`;

  return (
    <div className="converter-card" id="converter">
      <div className="converter-toolbar">
        <label htmlFor="fontSelector">Font</label>
        <select id="fontSelector" ref={fontSelector} onChange={changeFont}>
          {config.fonts.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <span className={listening ? "status listening" : "status"} id="status" role="status">
          <i></i>
          {statusText}
        </span>
      </div>
      <label className="sr-only" htmlFor="transcript">
        {languageName} text
      </label>
      <textarea
        id="transcript"
        ref={transcript}
        lang={config.lang}
        dir={config.direction === "rtl" ? "rtl" : undefined}
        spellCheck={false}
        style={font ? { ...config.textareaStyle, fontFamily: font } : config.textareaStyle}
        placeholder={config.placeholder}
        onInput={() => {
          if (!isListening.current) syncFinalTranscript();
        }}
      />
      <div className="converter-actions">
        <button
          className={listening ? "button record-button recording" : "button record-button"}
          id="recordButton"
          type="button"
          disabled={!supported}
          style={supported ? undefined : { opacity: 0.55 }}
          onClick={toggleRecording}
        >
          <span className="button-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 15a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v7a3 3 0 0 0 3 3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8" />
            </svg>
          </span>
          <span id="recordLabel">{listening ? "Stop listening" : messages.start}</span>
        </button>
        <div className="text-actions">
          <button id="copyButton" type="button" onClick={copy}>
            {icons && (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" />
              </svg>
            )}
            Copy
          </button>
          <button
            id="docButton"
            type="button"
            title={icons ? "Download as a Word document" : undefined}
            onClick={downloadDoc}
          >
            {icons && <DownloadIcon />}DOC
          </button>
          <button
            id="pdfButton"
            type="button"
            title={icons ? "Download as PDF" : undefined}
            onClick={downloadPdf}
          >
            {icons && <DownloadIcon />}PDF
          </button>
          <button id="clearButton" type="button" onClick={clear}>
            {icons && (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6" />
              </svg>
            )}
            Clear
          </button>
        </div>
      </div>
      <p className="compatibility-note" id="compatibilityNote">
        {supported ? config.note : messages.unsupported}
      </p>
      <Script src="/assets/js/html2pdf.bundle.min.js" strategy="afterInteractive" />
    </div>
  );
}
