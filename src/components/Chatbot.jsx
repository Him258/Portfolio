import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data';
import { getBotReply } from '../utils/chatbot';
import { ChatIcon, CloseIcon, WhatsAppIcon } from './Icons';

export function Chatbot() {
  const { chatbot, profile } = portfolioData;
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: chatbot.welcome, showWhatsapp: false },
  ]);

  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'auto' });
      inputRef.current?.focus();
    }
  }, [isOpen, messages]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const reply = getBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text: trimmed, showWhatsapp: false },
      {
        id: Date.now() + 1,
        sender: 'bot',
        text: reply.text,
        showWhatsapp: reply.showWhatsapp,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {isOpen && (
        <section
          id="ask-me-panel"
          className="chat-panel"
          role="dialog"
          aria-label="Ask me assistant"
        >
          <div className="chat-header">
            <div>
              <h2 className="chat-header-title">{chatbot.title}</h2>
              <p className="chat-header-sub">{chatbot.subtitle}</p>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="chat-messages" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-msg ${
                  msg.sender === 'user' ? 'chat-msg-user' : 'chat-msg-bot'
                }`}
              >
                <div>{msg.text}</div>
                {msg.showWhatsapp && (
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chat-msg-wa"
                  >
                    <WhatsAppIcon size={14} />
                    <span>Message on WhatsApp</span>
                  </a>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="chat-quick-replies" aria-label="Quick questions">
            {chatbot.quickReplies.map((label) => (
              <button
                key={label}
                type="button"
                className="quick-reply-btn"
                onClick={() => sendMessage(label)}
              >
                {label}
              </button>
            ))}
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <label htmlFor="chat-question-input" className="sr-only">
              Ask a question about {profile.name}
            </label>
            <input
              ref={inputRef}
              id="chat-question-input"
              type="text"
              className="chat-input"
              placeholder="Ask about skills, projects..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="chat-send">
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="fab-chat"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="ask-me-panel"
        aria-label={isOpen ? 'Close Ask me chat' : 'Open Ask me chat'}
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
        <span>{chatbot.title}</span>
      </button>
    </>
  );
}
