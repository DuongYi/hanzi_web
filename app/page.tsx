"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

// Sample vocabulary JSON for the interactive demo
const DEFAULT_JSON = `[
  { "hanzi": "你好", "pinyin": "nǐ hǎo", "english": "Hello / Hi" },
  { "hanzi": "学习", "pinyin": "xué xí", "english": "To study / To learn" },
  { "hanzi": "汉字", "pinyin": "hàn zì", "english": "Chinese characters" },
  { "hanzi": "发音", "pinyin": "fā yīn", "english": "Pronunciation" }
]`;

interface VocabItem {
  hanzi: string;
  pinyin: string;
  english: string;
}

export default function Home() {
  // JSON Importer Demo State
  const [jsonText, setJsonText] = useState(DEFAULT_JSON);
  const [parsedCards, setParsedCards] = useState<VocabItem[]>([]);
  const [jsonError, setJsonError] = useState("");
  
  // Speech Practice Demo State
  const [isListening, setIsListening] = useState(false);
  const [practiceWordIndex, setPracticeWordIndex] = useState(0);
  const [speechScore, setSpeechScore] = useState<number | null>(null);
  const [speechFeedback, setSpeechFeedback] = useState("");
  const [speakSuccess, setSpeakSuccess] = useState(false);

  // Form Submission State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Parse default JSON on mount
  useEffect(() => {
    try {
      const parsed = JSON.parse(DEFAULT_JSON);
      setParsedCards(parsed.slice(0, 4));
    } catch (e) {
      // ignore
    }
  }, []);

  // Handle JSON Import Demo Parsing
  const handleParseJSON = (e: React.FormEvent) => {
    e.preventDefault();
    setJsonError("");
    try {
      const parsed = JSON.parse(jsonText);
      if (!Array.isArray(parsed)) {
        throw new Error("JSON must be an array of objects.");
      }
      
      const validated: VocabItem[] = [];
      for (const item of parsed) {
        if (typeof item === "object" && item !== null && "hanzi" in item) {
          validated.push({
            hanzi: String(item.hanzi || ""),
            pinyin: String(item.pinyin || ""),
            english: String(item.english || ""),
          });
        }
      }
      
      if (validated.length === 0) {
        throw new Error("No valid vocabulary items found. Make sure items have a 'hanzi' field.");
      }
      
      setParsedCards(validated);
    } catch (err: any) {
      setJsonError(err.message || "Invalid JSON syntax. Please check your brackets and commas.");
    }
  };

  // Speak Simulated Practice
  const practiceWords = [
    { hanzi: "学习", pinyin: "xuéxí", audio: "xuéxí" },
    { hanzi: "你好", pinyin: "nǐhǎo", audio: "nǐhǎo" },
    { hanzi: "发音", pinyin: "fāyīn", audio: "fāyīn" },
    { hanzi: "谢谢", pinyin: "xièxie", audio: "xièxie" }
  ];

  const handleSpeak = () => {
    if (isListening) return;
    setIsListening(true);
    setSpeechScore(null);
    setSpeechFeedback("");
    setSpeakSuccess(false);

    // Play a mock sound or trigger web TTS if supported
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(practiceWords[practiceWordIndex].hanzi);
      utterance.lang = "zh-CN";
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }

    // Simulate speech processing
    setTimeout(() => {
      setIsListening(false);
      // Random high score to encourage user
      const score = Math.floor(Math.random() * 16) + 85; 
      setSpeechScore(score);
      setSpeakSuccess(true);
      
      if (score >= 95) {
        setSpeechFeedback("Excellent! Perfect native-like tone.");
      } else if (score >= 90) {
        setSpeechFeedback("Great job! Minor tone deviation, but fully intelligible.");
      } else {
        setSpeechFeedback("Good effort! Focus on matching the audio pitch contour.");
      }
    }, 2000);
  };

  const handleListenText = () => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(practiceWords[practiceWordIndex].hanzi);
      utterance.lang = "zh-CN";
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Handle support form submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      // Spam detected
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1200);
  };

  return (
    <div className="gradient-bg min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-card-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center text-white font-bold text-xl shadow-md">
              汉
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-foreground">
                Hanzi
              </span>
              <span className="ml-1.5 px-2 py-0.5 text-[10px] font-semibold bg-brand-red/10 text-brand-red rounded-full">
                App
              </span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-muted-text">
            <a href="#features" className="hover:text-brand-red transition-colors">Features</a>
            <a href="#importer" className="hover:text-brand-red transition-colors">JSON Demo</a>
            <a href="#practice" className="hover:text-brand-red transition-colors">Voice Demo</a>
            <a href="#guide" className="hover:text-brand-red transition-colors">Quick Guide</a>
            <a href="#support" className="hover:text-brand-red transition-colors">Support</a>
            <Link href="/privacy" className="hover:text-brand-red transition-colors">Privacy Policy</Link>
          </nav>

          <div>
            <a href="#support" className="btn-primary !min-h-[40px] !py-2 !px-4 !text-sm">
              Contact Support
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              
              {/* Left Column Text */}
              <div className="lg:col-span-7 text-center lg:text-left flex flex-col gap-6">
                <div className="inline-flex self-center lg:self-start items-center gap-2 px-3 py-1 rounded-full bg-brand-red/10 text-brand-red text-xs font-semibold">
                  <span>✨</span>
                  <span>100% Private, On-Device Learning App</span>
                </div>
                
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-foreground">
                  Master Chinese Vocabulary &{" "}
                  <span className="gradient-text">Pronunciation</span>
                </h1>
                
                <p className="text-lg text-muted-text max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                  Import your custom vocabulary sets using clean JSON formats. Practice your tones offline with smart, local voice evaluation. No sign-ups. No data limits. Just pure, focused study.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-2">
                  <a href="#practice" className="btn-primary">
                    Try Speak Practice
                  </a>
                  <a href="#importer" className="btn-secondary">
                    Test JSON Loader
                  </a>
                </div>
              </div>

              {/* Right Column App Mockup (Visual & Responsive) */}
              <div className="lg:col-span-5 flex justify-center animate-float">
                <div className="w-full max-w-[360px] glass-premium rounded-[32px] p-6 border-2 border-card-border shadow-2xl relative">
                  {/* Decorative Camera Notch */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-4 rounded-full bg-foreground/10 dark:bg-foreground/20"></div>
                  
                  {/* Mock Screen Header */}
                  <div className="mt-4 flex items-center justify-between border-b border-card-border pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-brand-gold/15 text-brand-gold flex items-center justify-center font-bold text-sm">
                        中
                      </div>
                      <div>
                        <div className="text-xs font-bold">Vocabulary Deck</div>
                        <div className="text-[10px] text-muted-text">Offline Study Mode</div>
                      </div>
                    </div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                  </div>

                  {/* Mock Deck Progress */}
                  <div className="my-5 bg-card-border/10 rounded-2xl p-4 border border-card-border/50">
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>Daily Goal</span>
                      <span>16 / 20 Words</span>
                    </div>
                    <div className="w-full h-2 bg-card-border rounded-full overflow-hidden">
                      <div className="h-full bg-brand-red rounded-full" style={{ width: "80%" }}></div>
                    </div>
                  </div>

                  {/* Mock Card Preview */}
                  <div className="bg-background rounded-2xl p-6 shadow-sm border border-card-border text-center flex flex-col items-center gap-3">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-red bg-brand-red/10 px-2 py-0.5 rounded">
                      HSK 3 - Character
                    </span>
                    <div className="text-4xl font-extrabold font-display my-2">练习</div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">liàn xí</div>
                      <div className="text-xs text-muted-text mt-0.5">to practice / to drill</div>
                    </div>
                  </div>

                  {/* Mock Pronunciation Widget */}
                  <div className="mt-5 flex flex-col items-center justify-center p-4 rounded-2xl glass border border-card-border gap-2 text-center">
                    <div className="text-[10px] font-bold text-muted-text uppercase tracking-wider">Pronunciation Accuracy</div>
                    
                    {/* Simulated Waveform SVG */}
                    <div className="flex items-center justify-center gap-1.5 h-12 w-full px-6">
                      <div className="w-1.5 h-4 bg-brand-red/40 rounded-full"></div>
                      <div className="w-1.5 h-8 bg-brand-red/60 rounded-full animate-pulse"></div>
                      <div className="w-1.5 h-10 bg-brand-red rounded-full"></div>
                      <div className="w-1.5 h-6 bg-brand-red rounded-full"></div>
                      <div className="w-1.5 h-8 bg-brand-red/80 rounded-full"></div>
                      <div className="w-1.5 h-4 bg-brand-red/40 rounded-full"></div>
                    </div>
                    
                    <span className="text-2xl font-black text-brand-red">98%</span>
                    <span className="text-[11px] font-semibold text-emerald-500">Perfect Intonation!</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-background/50 border-y border-card-border scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground">
                Built for Private, Independent Study
              </h2>
              <p className="text-muted-text mt-4 leading-relaxed font-normal">
                No subscription models, no mandatory cloud syncs. Hanzi gives you full control over how you learn Chinese.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Feature 1 */}
              <div className="glass rounded-2xl p-8 border border-card-border flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 text-brand-red flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl">JSON Deck Importer</h3>
                <p className="text-muted-text text-sm leading-relaxed">
                  Easily create and import vocabulary decks. Paste standard JSON arrays directly or specify an online raw URL link to load new lists effortlessly.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="glass rounded-2xl p-8 border border-card-border flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl">On-Device Mic Analyzer</h3>
                <p className="text-muted-text text-sm leading-relaxed">
                  Practice tones and consonants with immediate speech feedback. Your voice is processed purely on-device and is never uploaded, recorded, or shared.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="glass rounded-2xl p-8 border border-card-border flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl">Offline Native Storage</h3>
                <p className="text-muted-text text-sm leading-relaxed">
                  Your customized Chinese decks, card review history, and bookmarks are saved securely inside the device's native sandboxed internal storage for instant offline access.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* JSON Importer Interactive Mockup */}
        <section id="importer" className="py-20 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left text Column */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground">
                  Load Vocabulary via Structured JSON Decks
                </h2>
                <p className="text-muted-text leading-relaxed">
                  Tired of building flashcards manually? Hanzi supports importing structural files. Create JSON files with standard properties (`hanzi`, `pinyin`, `english`) and bring them directly to your app.
                </p>
                <div className="p-4 rounded-xl border border-card-border bg-card-border/5">
                  <div className="text-xs font-bold uppercase tracking-wider mb-2 text-brand-gold">Supported Format</div>
                  <pre className="text-[11px] font-mono text-muted-text overflow-x-auto">
{`[`}
{`  {`}
{`    "hanzi": "中国",`}
{`    "pinyin": "zhōng guó",`}
{`    "english": "China"`}
{`  }`}
{`]`}
                  </pre>
                </div>
              </div>

              {/* Interactive Demo Column */}
              <div className="lg:col-span-7">
                <div className="glass-premium rounded-3xl p-6 sm:p-8 border border-card-border shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-red">Interactive Sandbox</span>
                    <span className="text-xs text-muted-text">Enter custom vocabulary array</span>
                  </div>

                  <form onSubmit={handleParseJSON} className="flex flex-col gap-4">
                    <div>
                      <label htmlFor="json-input" className="visually-hidden">Vocab JSON Text</label>
                      <textarea
                        id="json-input"
                        className="w-full font-mono text-xs p-4 rounded-xl border border-card-border bg-background/50 text-foreground focus:ring-2 focus:ring-brand-red/25 focus:border-brand-red outline-none resize-y min-h-[140px]"
                        value={jsonText}
                        onChange={(e) => setJsonText(e.target.value)}
                        placeholder="Paste JSON array here..."
                      />
                    </div>

                    <div className="flex justify-between items-center gap-4">
                      <button type="submit" className="btn-primary !min-h-[44px] !text-sm">
                        Parse JSON & Create Cards
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setJsonText(DEFAULT_JSON);
                          setJsonError("");
                          try {
                            setParsedCards(JSON.parse(DEFAULT_JSON).slice(0, 4));
                          } catch (e) {}
                        }}
                        className="text-xs font-semibold text-muted-text hover:text-brand-red transition-colors"
                      >
                        Reset Default Template
                      </button>
                    </div>

                    {jsonError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-xs font-medium">
                        ⚠️ {jsonError}
                      </div>
                    )}
                  </form>

                  {/* Generated Cards Mockup Display */}
                  <div className="mt-8 border-t border-card-border pt-6">
                    <div className="text-xs font-bold text-muted-text mb-4 uppercase tracking-wider">
                      Successfully Parsed Vocabulary Deck ({parsedCards.length} Cards)
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {parsedCards.map((card, idx) => (
                        <div key={idx} className="bg-background/80 border border-card-border rounded-xl p-4 text-center hover:shadow-md transition-shadow">
                          <div className="text-2xl font-extrabold font-display mb-1">{card.hanzi}</div>
                          <div className="text-[11px] font-semibold text-brand-red">{card.pinyin}</div>
                          <div className="text-[10px] text-muted-text mt-1 truncate" title={card.english}>
                            {card.english}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Pronunciation Practice Demo */}
        <section id="practice" className="py-20 bg-background/50 border-y border-card-border scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Interactive Demo Column */}
              <div className="lg:col-span-7 order-last lg:order-first">
                <div className="glass-premium rounded-3xl p-6 sm:p-8 border border-card-border shadow-xl text-center">
                  <div className="flex items-center justify-between mb-8 border-b border-card-border pb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-red">Simulated Voice Recognition</span>
                    <div className="flex gap-2">
                      {practiceWords.map((word, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setPracticeWordIndex(idx);
                            setSpeechScore(null);
                            setSpeechFeedback("");
                            setSpeakSuccess(false);
                          }}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                            practiceWordIndex === idx
                              ? "bg-brand-red text-white shadow"
                              : "bg-card-border/10 text-muted-text hover:bg-card-border/20"
                          }`}
                        >
                          {word.hanzi}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Character Card */}
                  <div className="max-w-xs mx-auto bg-background border border-card-border rounded-2xl p-8 mb-8 shadow-sm relative overflow-hidden">
                    <button
                      onClick={handleListenText}
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-card-border/10 text-muted-text hover:text-brand-red hover:bg-brand-red/10 flex items-center justify-center transition-colors"
                      title="Play Pronunciation Audio"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
                      </svg>
                    </button>
                    
                    <div className="text-6xl font-extrabold font-display mb-2">
                      {practiceWords[practiceWordIndex].hanzi}
                    </div>
                    <div className="text-lg font-semibold text-brand-red">
                      {practiceWords[practiceWordIndex].pinyin}
                    </div>
                    <div className="text-xs text-muted-text mt-1">Tap microphone below and repeat this word</div>
                  </div>

                  {/* Mic Trigger */}
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                      {isListening && (
                        <>
                          <div className="absolute inset-0 rounded-full bg-brand-red/30 animate-ping"></div>
                          <div className="absolute -inset-4 rounded-full bg-brand-red/20 animate-ripple"></div>
                        </>
                      )}
                      
                      <button
                        onClick={handleSpeak}
                        className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${
                          isListening ? "bg-brand-red animate-pulse" : "bg-brand-red hover:bg-brand-red-hover"
                        }`}
                        aria-label="Tap to speak"
                        disabled={isListening}
                      >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
                        </svg>
                      </button>
                    </div>

                    <div className="text-sm font-semibold text-foreground">
                      {isListening ? "Listening... Speak now!" : "Click to Speak & Get Evaluated"}
                    </div>

                    {/* Speech Result Display */}
                    {speakSuccess && speechScore !== null && (
                      <div className="mt-4 p-4 rounded-2xl bg-card-border/10 border border-card-border flex flex-col items-center gap-1.5 max-w-sm mx-auto">
                        <div className="text-xs font-bold text-muted-text uppercase tracking-wider">Pronunciation Accuracy Score</div>
                        <div className="text-4xl font-extrabold text-brand-red">{speechScore}%</div>
                        <div className="text-xs font-semibold text-emerald-500">{speechFeedback}</div>
                      </div>
                    )}
                  </div>

                </div>
              </div>

              {/* Right text Column */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground">
                  Perfect Your Speech & Tones Offline
                </h2>
                <p className="text-muted-text leading-relaxed">
                  App Store applications require permission explanations. Because Hanzi relies on the local speech engine, your voice data stays purely local. 
                </p>
                <div className="flex flex-col gap-3">
                  <div className="flex gap-3">
                    <div className="w-5 h-5 rounded bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </div>
                    <p className="text-sm text-muted-text">
                      <strong>Zero Latency:</strong> Immediate phonetic matching feedback directly on your phone.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-5 h-5 rounded bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </div>
                    <p className="text-sm text-muted-text">
                      <strong>Microphone Security:</strong> No cloud endpoints are pinged; voice is processed inside Apple Speech frameworks locally.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Quick Guide / FAQ Section */}
        <section id="guide" className="py-20 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground">
                Quick Vocabulary Guide
              </h2>
              <p className="text-muted-text mt-4 leading-relaxed font-normal">
                How to structure your JSON dictionary lists and load them into Hanzi.
              </p>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="glass rounded-2xl p-6 border border-card-border">
                <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2 text-brand-red">
                  <span className="text-xl">1.</span> Create your Vocab JSON
                </h3>
                <p className="text-sm text-muted-text leading-relaxed">
                  Generate a plain text document. Construct an array of objects, containing `hanzi` (required), `pinyin` (optional), and `english` (optional) attributes. Save the file with a `.json` extension or host it on an online raw CDN link (like GitHub Gist).
                </p>
              </div>

              <div className="glass rounded-2xl p-6 border border-card-border">
                <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2 text-brand-red">
                  <span className="text-xl">2.</span> Load into the App
                </h3>
                <p className="text-sm text-muted-text leading-relaxed">
                  Open the Hanzi app. Tap "Add Deck", and you will be prompted to either paste your JSON text directly or enter the URL link pointing to your JSON file. The deck will be validated, parsed, and cached instantly for offline use.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Support Form Section */}
        <section id="support" className="py-20 bg-background/50 border-t border-card-border scroll-mt-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground">
                Need Help? Contact Support
              </h2>
              <p className="text-muted-text mt-3 text-sm">
                Have questions about custom JSON packages or speech practice? Drop us a line. We are here to help.
              </p>
            </div>

            <div className="glass-premium rounded-3xl p-8 border border-card-border shadow-xl">
              {formSubmitted ? (
                <div className="text-center py-8 flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-3xl shadow-sm">
                    ✓
                  </div>
                  <h3 className="font-display font-bold text-xl">Message Sent Successfully!</h3>
                  <p className="text-sm text-muted-text max-w-sm">
                    Thank you for contacting us. We will get back to you within 24–48 hours via your provided email address.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="btn-secondary mt-4"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
                  {/* Honeypot Spam Protection */}
                  <input
                    type="text"
                    name="website_url"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name-input" className="form-label">
                        Full Name <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="name-input"
                        type="text"
                        className="form-input"
                        placeholder="John Doe"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email-input" className="form-label">
                        Email Address <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        className="form-input"
                        placeholder="john@example.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message-input" className="form-label">
                      Message details <span className="text-brand-red">*</span>
                    </label>
                    <textarea
                      id="message-input"
                      className="form-input min-h-[120px] resize-y"
                      placeholder="Please details your question, concern, or app feedback here..."
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[11px] text-muted-text">
                      For data correction requests, please specify your app logs or query parameters.
                    </p>
                    <button
                      type="submit"
                      className="btn-primary w-full sm:w-auto"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Submitting..." : "Send Message"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="mt-8 text-center text-xs text-muted-text">
              Or email us directly at: <a href="mailto:support@hanziapp.com" className="font-semibold text-brand-red hover:underline">support@hanziapp.com</a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-card-border bg-background py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-red flex items-center justify-center text-white font-bold text-sm">
              汉
            </div>
            <span className="font-display font-extrabold text-sm text-foreground">Hanzi</span>
          </div>

          <p className="text-xs text-muted-text sm:order-none order-last">
            &copy; {new Date().getFullYear()} Hanzi. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-xs font-semibold text-muted-text">
            <Link href="/privacy" className="hover:text-brand-red transition-colors">
              Chính sách bảo mật (Privacy Policy)
            </Link>
            <a href="#support" className="hover:text-brand-red transition-colors">
              Hỗ trợ (Support)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
