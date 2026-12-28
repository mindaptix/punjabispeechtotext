import type { ConverterConfig } from "../components/Converter";

export const punjabiConverter: ConverterConfig = {
  languageName: "Punjabi",
  lang: "pa",
  speechLanguage: "pa-IN",
  direction: "ltr",
  filePrefix: "punjabi-transcript",
  fonts: [
    { label: "Noto Sans Gurmukhi", value: "'Noto Sans Gurmukhi', sans-serif" },
    { label: "Noto Serif Gurmukhi", value: "'Noto Serif Gurmukhi', serif" },
    { label: "Mukta Mahee", value: "'Mukta Mahee', 'Noto Sans Gurmukhi', sans-serif" },
    { label: "Baloo Paaji 2", value: "'Baloo Paaji 2', 'Noto Sans Gurmukhi', sans-serif" },
    { label: "Anek Gurmukhi", value: "'Anek Gurmukhi', 'Noto Sans Gurmukhi', sans-serif" },
    { label: "Raavi (if installed)", value: "'Raavi', 'Noto Sans Gurmukhi', sans-serif" },
    { label: "Arial Unicode (if installed)", value: "'Arial Unicode MS', 'Noto Sans Gurmukhi', sans-serif" },
  ],
  placeholder: "ਮਾਈਕ ਦਬਾਓ ਅਤੇ ਬੋਲਣਾ ਸ਼ੁਰੂ ਕਰੋ… ਤੁਹਾਡੀ ਪੰਜਾਬੀ ਲਿਖਤ ਇੱਥੇ ਆਵੇਗੀ।",
  showButtonIcons: true,
  note: (
    <>
      Works best in Chrome or Edge. Your text isn&apos;t saved, so copy or download it before leaving.
      Problems? See <a href="punjabi-voice-typing-troubleshooting.html">troubleshooting</a>.
    </>
  ),
  messages: {
    start: "Start speaking",
    unsupported:
      "Live speech recognition is not supported in this browser. Please open this page in Google Chrome or Microsoft Edge.",
    alreadyStarting: "Microphone is already starting. Please wait.",
    copied: "Punjabi transcript copied.",
    nothingToCopy: "There is no transcript to copy.",
    nothingToDownload: "There is no transcript to download.",
    cleared: "Transcript cleared.",
    pdfFailed: "PDF could not be created. Please try again.",
    errors: {
      "not-allowed": "Microphone permission was denied. Allow it from the icon next to the web address.",
      "service-not-allowed": "This browser blocked speech recognition. Try Google Chrome.",
      "audio-capture": "No working microphone was found.",
      "no-speech": "No speech was detected. Please try again.",
      "language-not-supported": "Punjabi recognition isn't available in this browser. Try Google Chrome.",
      network: "Speech service is unavailable. Check your connection.",
    },
  },
};

/** Hindi and Urdu share the same wording; only the language name differs. */
function languageDefaults(languageName: string) {
  return {
    languageName,
    note: "Works best in Chrome or Edge. Your text isn't saved, so copy or download it before leaving.",
    messages: {
      start: `Start ${languageName} typing`,
      unsupported:
        "Live voice typing is not supported in this browser. Please use the latest Chrome or Edge.",
      alreadyStarting: "Microphone is already starting.",
      copied: `${languageName} text copied.`,
      nothingToCopy: "There is no text to copy.",
      nothingToDownload: "There is no text to download.",
      cleared: "Text cleared.",
      pdfFailed: "PDF could not be created.",
      errors: {
        "not-allowed": "Microphone permission was denied.",
        "audio-capture": "No working microphone was found.",
        "no-speech": "No speech was detected. Please try again.",
        network: "Speech service is unavailable. Check your connection.",
      },
    },
  };
}

export const hindiConverter: ConverterConfig = {
  ...languageDefaults("Hindi"),
  lang: "hi",
  speechLanguage: "hi-IN",
  direction: "ltr",
  filePrefix: "hindi-transcript",
  fonts: [
    { label: "Noto Sans Devanagari", value: "'Noto Sans Devanagari', sans-serif" },
    { label: "Noto Serif Devanagari", value: "'Noto Serif Devanagari', serif" },
    { label: "Mukta", value: "'Mukta', 'Noto Sans Devanagari', sans-serif" },
    { label: "Hind", value: "'Hind', 'Noto Sans Devanagari', sans-serif" },
    { label: "Mangal (if installed)", value: "'Mangal', 'Noto Sans Devanagari', sans-serif" },
    { label: "Kokila (if installed)", value: "'Kokila', 'Noto Serif Devanagari', serif" },
  ],
  placeholder: "माइक दबाएँ और बोलना शुरू करें… आपका हिंदी टेक्स्ट यहाँ दिखेगा।",
  textareaStyle: { fontFamily: "'Noto Sans Devanagari', sans-serif" },
};

export const urduConverter: ConverterConfig = {
  ...languageDefaults("Urdu"),
  lang: "ur",
  speechLanguage: "ur-PK",
  direction: "rtl",
  filePrefix: "urdu-transcript",
  fonts: [
    { label: "Noto Nastaliq Urdu", value: "'Noto Nastaliq Urdu', serif" },
    { label: "Gulzar (Nastaliq)", value: "'Gulzar', 'Noto Nastaliq Urdu', serif" },
    { label: "Noto Naskh Arabic", value: "'Noto Naskh Arabic', serif" },
    { label: "Noto Sans Arabic", value: "'Noto Sans Arabic', sans-serif" },
    {
      label: "Jameel Noori Nastaleeq (if installed)",
      value: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif",
    },
  ],
  placeholder: "مائیک دبائیں اور بولنا شروع کریں… آپ کا اردو متن یہاں نظر آئے گا۔",
  textareaStyle: { fontFamily: "'Noto Nastaliq Urdu', serif", textAlign: "right" },
};
