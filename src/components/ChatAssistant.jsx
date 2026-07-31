import { useEffect, useRef, useState } from 'react';
import { CHAT_CONFIG } from '../lib/chatConfig.js';
import '../styles/chat-assistant.css';

const ENDPOINT = CHAT_CONFIG.apiEndpoint || '/api/chat';

export default function ChatAssistant({ lang = 'en' }) {
  const labels = CHAT_CONFIG.labels[lang] || CHAT_CONFIG.labels.en;
  const errorText = labels.error.replace('{phone}', CHAT_CONFIG.phone);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: labels.greeting }]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [error, setError] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sending, open]);

  async function sendMessage(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    const nextMessages = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setInput('');
    setSending(true);
    setError('');

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages })
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      if (data.leadCaptured) setLeadCaptured(true);
    } catch {
      setError(errorText);
    } finally {
      setSending(false);
    }
  }

  if (!CHAT_CONFIG.enabled) return null;

  return (
    <div className="chat-widget">
      {open ? (
        <div className="chat-panel" role="dialog" aria-label={CHAT_CONFIG.businessName}>
          <div className="chat-panel-header">
            <span>{CHAT_CONFIG.businessName}</span>
            <button type="button" className="chat-icon-btn" onClick={() => setOpen(false)} aria-label="Close chat">
              <CloseIcon />
            </button>
          </div>

          <div className="chat-messages" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble chat-bubble-${m.role}`}>{m.content}</div>
            ))}
            {sending ? (
              <div className="chat-bubble chat-bubble-assistant chat-typing" aria-live="polite">
                <span />
                <span />
                <span />
              </div>
            ) : null}
            {leadCaptured ? <div className="chat-lead-banner">{labels.leadConfirmation}</div> : null}
            {error ? <div className="chat-error">{error}</div> : null}
          </div>

          <form className="chat-input-row" onSubmit={sendMessage}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={labels.placeholder}
              maxLength={500}
              disabled={sending}
              aria-label={labels.placeholder}
            />
            <button type="submit" disabled={sending || !input.trim()}>{labels.send}</button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        className="chat-bubble-toggle"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={labels.bubbleLabel}
        aria-expanded={open}
      >
        {open ? <CloseIcon /> : <ChatIcon />}
      </button>
    </div>
  );
}

function ChatIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5v-8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
