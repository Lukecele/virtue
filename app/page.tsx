"use client";

import { useState, useEffect, useRef } from "react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  penance?: string;
}

const APP_URL = "https://virtue-ecru.vercel.app";
const REPO_URL = "https://github.com/Lukecele/virtue";

const INITIAL_GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Greetings, traveler. I am the High Priest of Virtue — a deterministic, zero-LLM conversational oracle. Confess a trading regret, ask for a live crypto quote (e.g. 'btc price'), paste a link, or type /help to explore.",
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Conversational Chat Bot State
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Voluntary Share Modal State
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [customTweetText, setCustomTweetText] = useState(
    `Just confessed my worst trades at the Virtue Forgiveness Booth — a zero-LLM rule-based NLP chatbot built by @Lukecele!\n\nTry it: ${APP_URL}`
  );

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping]);

  const sendMessageText = async (userText: string) => {
    if (!userText.trim() || isTyping) return;
    const updatedMessages = [...chatMessages, { role: "user" as const, content: userText.trim() }];
    setChatMessages(updatedMessages);
    setIsTyping(true);

    try {
      const response = await fetch("/api/absolution", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      const data = await response.json();
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          penance: data.penance,
        },
      ]);
    } catch (error) {
      console.error("Error sending message:", error);
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "The High Priest is meditating in the blocks. Speak again, my child. 🙏",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isTyping) return;
    const text = chatInput.trim();
    setChatInput("");
    await sendMessageText(text);
  };

  const resetChat = () => {
    setChatInput("");
    setChatMessages([INITIAL_GREETING]);
  };

  const openSuggestRuleIssue = () => {
    window.open(`${REPO_URL}/issues/new`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Header / Navbar */}
      <header className="navbar">
        <div className="container nav-container">
          <div className="logo-group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img src="/virtue.jpg" alt="Virtue Logo" className="logo-icon" />
            <span className="logo-text">Virtue</span>
          </div>

          <nav className="nav-links">
            <a href="#booth" className="nav-link">Chatbot</a>
            <a href="#architecture" className="nav-link">How It Works</a>
            <a href="https://lucacelebrano.me/" target="_blank" rel="noopener noreferrer" className="nav-link">
              Portfolio ↗
            </a>
          </nav>

          <div className="nav-actions-desktop" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-btn"
              style={{
                background: "rgba(255, 215, 0, 0.12)",
                border: "1px solid rgba(255, 215, 0, 0.35)",
                color: "#ffd700",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              ⭐ Star on GitHub
            </a>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-nav-overlay">
          <nav className="mobile-nav-links">
            <a href="#booth" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Chatbot</a>
            <a href="#architecture" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
            <a
              href="https://lucacelebrano.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Portfolio ↗
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-btn"
              style={{
                background: "rgba(255, 215, 0, 0.15)",
                border: "1px solid rgba(255, 215, 0, 0.4)",
                color: "#ffd700",
                textAlign: "center",
                display: "block",
                marginTop: "10px",
              }}
              onClick={() => setMobileMenuOpen(false)}
            >
              ⭐ Star on GitHub
            </a>
          </nav>
        </div>
      )}

      {/* Compact Chatbot-First Hero + Forgiveness Booth */}
      <section className="section" id="booth" style={{ paddingTop: "110px", paddingBottom: "48px" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 30px" }}>
            <div className="hero-tagline-badge" style={{ display: "inline-flex", marginBottom: "14px" }}>
              ZERO-LLM · DETERMINISTIC NLP CHATBOT · OPEN SOURCE
            </div>
            <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", marginBottom: "12px" }}>
              Virtue — <span className="text-glow-gold">The Forgiveness Booth</span>
            </h1>
            <p className="hero-description" style={{ margin: "0 auto", maxWidth: "660px" }}>
              An open-source ELIZA-inspired conversational engine with grammatical pronoun reflection, fuzzy semantic
              scoring, live Binance &amp; CoinGecko market quotes, and URL metadata inspection — with zero LLM API keys
              and zero tokens attached.
            </p>
          </div>

          <div className="glass-card booth-card">
            <div className="chat-header-actions">
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.95rem", color: "var(--text-secondary)", fontWeight: 600 }}>
                  Status: <span style={{ color: "#00ba7c" }}>Online (Rule-Based NLP Engine)</span>
                </span>
                <button
                  onClick={() => sendMessageText("/help")}
                  style={{
                    padding: "3px 10px",
                    borderRadius: "20px",
                    background: "rgba(243, 186, 47, 0.15)",
                    border: "1px solid var(--accent-gold)",
                    color: "var(--accent-gold)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                  type="button"
                >
                  📜 /help
                </button>
                <button
                  onClick={() => setIsShareModalOpen(true)}
                  style={{
                    padding: "3px 10px",
                    borderRadius: "20px",
                    background: "rgba(29, 155, 240, 0.15)",
                    border: "1px solid #1d9bf0",
                    color: "#1d9bf0",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                  type="button"
                >
                  Share on X
                </button>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <button
                  type="button"
                  onClick={openSuggestRuleIssue}
                  className="chat-improve-btn"
                  id="chat-improve-btn"
                  title="Suggest a new rule or improvement on GitHub"
                >
                  💡 Suggest Rule
                </button>
                <button onClick={resetChat} className="chat-reset-btn" id="chat-reset-btn" type="button">
                  Reset Chat
                </button>
              </div>
            </div>

            <div className="chat-window">
              <div className="chat-messages-list">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`chat-bubble-container ${msg.role === "user" ? "user" : "priest"}`}>
                    {msg.role === "assistant" && (
                      <div className="chat-avatar-wrapper">
                        <img src="/virtue.jpg" alt="Virtue Oracle Avatar" className="chat-avatar-img" />
                      </div>
                    )}

                    <div className={`chat-bubble ${msg.role === "user" ? "user" : "priest"}`}>
                      <div style={{ whiteSpace: "pre-line" }}>{msg.content}</div>

                      {msg.penance && (
                        <div className="chat-penance-area">
                          <div className="chat-penance-title">✨ Penance Issued</div>
                          <div className="chat-penance-text">&ldquo;{msg.penance}&rdquo;</div>
                          <div style={{ display: "flex", gap: "8px", marginTop: "8px", flexWrap: "wrap" }}>
                            <button
                              type="button"
                              onClick={() => {
                                const tweetText = `Confessed my trading sins at the Virtue Forgiveness Booth! 🙏\n\nPenance: "${msg.penance}"\n\nTry the open-source NLP chatbot: ${APP_URL}`;
                                window.open(
                                  `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`,
                                  "_blank",
                                  "noopener,noreferrer"
                                );
                              }}
                              className="chat-share-btn"
                            >
                              Share Penance
                            </button>
                            <button
                              onClick={openSuggestRuleIssue}
                              className="chat-improve-btn"
                              type="button"
                              title="Open a GitHub issue to suggest new rules"
                            >
                              💡 Suggest Rule
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="chat-typing-indicator">
                    <div className="chat-avatar-wrapper">
                      <img src="/virtue.jpg" alt="Virtue Oracle Avatar" className="chat-avatar-img" />
                    </div>
                    <div className="chat-bubble priest" style={{ display: "flex", gap: "6px", padding: "12px 16px" }}>
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                    </div>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Quick Suggestion Chips */}
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  padding: "8px 10px",
                  overflowX: "auto",
                  background: "rgba(0,0,0,0.25)",
                  borderTop: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                {[
                  { label: "📜 /help", cmd: "/help" },
                  { label: "😅 I panic sold", cmd: "I panic sold at the bottom" },
                  { label: "💥 Liquidated 50x", cmd: "I got liquidated on 50x leverage" },
                  { label: "📊 BTC Price", cmd: "btc price" },
                  { label: "📊 ETH Price", cmd: "eth price" },
                  { label: "📊 BNB Price", cmd: "bnb price" },
                  { label: "📊 SOL Price", cmd: "sol price" },
                  { label: "4️⃣ Rule 4", cmd: "4" },
                  { label: "🤖 Who built you?", cmd: "who built you?" },
                ].map((chip, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => sendMessageText(chip.cmd)}
                    disabled={isTyping}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "14px",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      color: "var(--text-secondary)",
                      fontSize: "0.76rem",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {/* Chat Input Form */}
              <form onSubmit={handleSendMessage} className="chat-input-wrapper">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Confess a trading regret, ask 'btc price', or paste a link..."
                  className="chat-text-input"
                  disabled={isTyping}
                  required
                  id="chat-message-input"
                />
                <button
                  type="submit"
                  className="chat-send-btn"
                  disabled={isTyping || !chatInput.trim()}
                  id="chat-send-btn"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture / How It Works */}
      <section className="section" id="architecture" style={{ background: "rgba(255, 255, 255, 0.01)", paddingTop: "48px" }}>
        <div className="container">
          <h2 className="section-title">
            How <span className="text-glow-gold">Virtue</span> Works
          </h2>
          <p className="section-subtitle">
            Pure deterministic engineering — no external LLM billing, no hallucinated advice, instant responses.
          </p>

          <div className="tokenomics-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            <div className="glass-card tok-card">
              <div className="tok-icon-wrapper">0 LLM</div>
              <h3>Deterministic ELIZA NLP</h3>
              <p>
                Ordered regex intent rules, pronoun &amp; grammar reflection, fuzzy keyword scoring, civility filtering,
                and multilingual routing — running cleanly in Node.js with zero AI API keys.
              </p>
            </div>

            <div className="glass-card tok-card">
              <div
                className="tok-icon-wrapper"
                style={{ color: "var(--accent-purple)", borderColor: "rgba(157, 78, 221, 0.25)" }}
              >
                Live
              </div>
              <h3>Market &amp; Link Oracles</h3>
              <p>
                Ask for live spot quotes (<code>btc price</code>, <code>eth price</code>, <code>bnb price</code>,{" "}
                <code>sol price</code>) via Binance with CoinGecko fallback, or paste an X/web URL for live metadata
                inspection.
              </p>
            </div>

            <div className="glass-card tok-card">
              <div
                className="tok-icon-wrapper"
                style={{ color: "#00ba7c", borderColor: "rgba(0, 186, 124, 0.25)" }}
              >
                MIT
              </div>
              <h3>Open-Source &amp; Token-Free</h3>
              <p>
                Built with Next.js 16, React 19, and TypeScript. Zero wallet connection, no launched token, no database
                logging — just an experimental conversational showcase by{" "}
                <a
                  href="https://github.com/Lukecele"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--accent-gold)", textDecoration: "underline" }}
                >
                  @Lukecele
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid" style={{ gridTemplateColumns: "1.5fr 1fr" }}>
            <div>
              <div className="footer-logo">
                <img
                  src="/virtue.jpg"
                  alt="Virtue Logo"
                  style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1px solid var(--accent-gold)" }}
                />
                <span className="logo-text" style={{ fontSize: "1.3rem" }}>Virtue</span>
              </div>
              <p className="footer-description">
                Deterministic rule-based conversational NLP engine and crypto-confession chatbot built by{" "}
                <a
                  href="https://lucacelebrano.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--accent-gold)", textDecoration: "underline" }}
                >
                  Luca Celebrano
                </a>
                .
              </p>
            </div>

            <div className="footer-flap-container" style={{ textAlign: "right" }}>
              <div className="footer-title">Open Source</div>
              <p style={{ fontSize: "0.95rem", marginBottom: "15px", color: "var(--text-secondary)" }}>
                Inspect the rules, run tests, or fork your own deterministic bot.
              </p>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-btn"
                style={{ display: "inline-block" }}
              >
                View on GitHub ↗
              </a>
            </div>
          </div>

          <div className="footer-copyright">
            MIT License · Built by Luca Celebrano (@Lukecele)
            <div className="footer-disclaimer">
              Disclaimer: Virtue is a free, open-source rule-based conversational chatbot built for educational and
              entertainment purposes. There is no launched token, no contract address, and no affiliation with Binance
              or Changpeng Zhao. Live market quotes are fetched from public APIs (Binance / CoinGecko) and are not
              financial advice.
            </div>
          </div>
        </div>
      </footer>

      {/* Voluntary Share Modal */}
      {isShareModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "rgba(20, 20, 30, 0.95)",
              border: "1px solid rgba(243, 186, 47, 0.3)",
              borderRadius: "20px",
              padding: "24px",
              maxWidth: "500px",
              width: "100%",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "1.2rem", color: "var(--accent-gold)", margin: 0 }}>
                Share Virtue on X
              </h3>
              <button
                type="button"
                onClick={() => setIsShareModalOpen(false)}
                style={{ background: "none", border: "none", color: "var(--text-secondary)", fontSize: "1.4rem", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: "flex", gap: "6px", marginBottom: "12px", overflowX: "auto", paddingBottom: "4px" }}>
              {[
                {
                  title: "🕊️ Confession Booth",
                  text: `Just confessed my worst trades at the Virtue Forgiveness Booth — a zero-LLM rule-based NLP chatbot built by @Lukecele!\n\nTry it: ${APP_URL}`,
                },
                {
                  title: "⚙️ Zero-LLM NLP",
                  text: `Exploring Virtue: an open-source ELIZA-style deterministic NLP chatbot with live Binance/CoinGecko quotes and zero LLM API keys.\n\n${REPO_URL}`,
                },
                {
                  title: "✏️ Blank",
                  text: "",
                },
              ].map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCustomTweetText(preset.text)}
                  style={{
                    padding: "4px 10px",
                    borderRadius: "12px",
                    background: "rgba(243, 186, 47, 0.1)",
                    border: "1px solid rgba(243, 186, 47, 0.25)",
                    color: "var(--accent-gold)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    cursor: "pointer",
                  }}
                >
                  {preset.title}
                </button>
              ))}
            </div>

            <textarea
              value={customTweetText}
              onChange={(e) => setCustomTweetText(e.target.value)}
              rows={5}
              style={{
                width: "100%",
                background: "rgba(0, 0, 0, 0.4)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                borderRadius: "12px",
                padding: "12px",
                color: "#fff",
                fontSize: "0.92rem",
                fontFamily: "inherit",
                resize: "none",
                marginBottom: "8px",
                outline: "none",
              }}
            />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <span style={{ fontSize: "0.8rem", color: customTweetText.length > 280 ? "#ff4d4d" : "var(--text-secondary)" }}>
                {customTweetText.length} / 280 characters
              </span>
            </div>

            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={() => setIsShareModalOpen(false)}
                style={{
                  padding: "10px 18px",
                  borderRadius: "12px",
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "none",
                  color: "#fff",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  window.open(
                    `https://twitter.com/intent/tweet?text=${encodeURIComponent(customTweetText)}`,
                    "_blank",
                    "noopener,noreferrer"
                  );
                  setIsShareModalOpen(false);
                }}
                disabled={!customTweetText.trim()}
                style={{
                  padding: "10px 20px",
                  borderRadius: "12px",
                  background: "#1d9bf0",
                  border: "none",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  cursor: "pointer",
                }}
              >
                Post on X
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
