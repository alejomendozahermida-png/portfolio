import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { LangContext } from '../App';

const TEXT = {
  fr: {
    open: 'Poser une question', title: 'Alejandro, version IA', close: 'Fermer', send: 'Envoyer',
    hello: 'Salut ! On parle de quoi ?',
    placeholder: 'Votre question', typing: 'Réponse en cours…', cv: 'Télécharger le CV',
    note: 'Réponses générées par IA, elles peuvent contenir des erreurs.',
    rate: 'Trop de messages d’un coup. Réessayez dans une minute.',
    error: 'Je n’arrive pas à répondre pour le moment. Vous pouvez m’écrire :',
    suggestions: ['Pourquoi l’IA après la vente ?', 'Le projet qui vous a le plus appris ?', 'Comment travaillez-vous ?'],
  },
  en: {
    open: 'Ask a question', title: 'Alejandro, AI version', close: 'Close', send: 'Send',
    hello: 'Hi! What shall we talk about?',
    placeholder: 'Your question', typing: 'Writing…', cv: 'Download CV',
    note: 'AI-generated answers, they may contain mistakes.',
    rate: 'Too many messages at once. Try again in a minute.',
    error: 'I can’t answer right now. You can email me:',
    suggestions: ['Why AI after retail?', 'Which project taught you the most?', 'How do you work?'],
  },
};

const STILL = window.matchMedia('(prefers-reduced-motion: reduce)');

// Le réseau livre le texte par paquets irréguliers : on le dévoile mot par mot à un rythme régulier.
function Reveal({ text, onStep }) {
  const parts = text.split(/(\s+)/);
  const [shown, setShown] = useState(STILL.matches ? Infinity : 1);

  useEffect(() => {
    if (shown >= parts.length) return undefined;
    // Courte pause après une phrase, comme quelqu'un qui écrit.
    const pause = /[.!?:]$/.test(parts[shown - 2] || '') ? 220 : 45;
    const timer = setTimeout(() => setShown(shown + 2), pause);
    return () => clearTimeout(timer);
  }, [shown, parts]);
  useEffect(() => { onStep(); }, [shown, onStep]);

  return parts.slice(0, shown).map((part, i) => (i % 2 ? part : <span key={i} className="chat-word">{part}</span>));
}

export default function ChatBot() {
  const { t, lang } = useContext(LangContext);
  const x = TEXT[lang];
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const log = useRef(null);
  const input = useRef(null);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  const toBottom = useCallback(() => { log.current?.scrollTo(0, log.current.scrollHeight); }, []);
  useEffect(() => { toBottom(); }, [messages, busy, error, toBottom]);

  const ask = async (question) => {
    const content = question.trim();
    if (!content || busy) return;
    const next = [...messages, { role: 'user', content }];
    setMessages(next);
    setDraft('');
    setError('');
    setBusy(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, messages: next.map(({ role, content: text, sig }) => ({ role, content: text, sig })) }),
      });
      if (res.status === 429) return setError(x.rate);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        const [text, sig] = reply.split('\u001e');
        setMessages([...next, { role: 'assistant', content: text, sig }]);
      }
    } catch (err) {
      console.error('Assistant indisponible', err);
      setError(`${x.error} ${t.contact.email}`);
    } finally {
      setBusy(false);
    }
  };

  const close = () => {
    setMessages((list) => list.map((m) => ({ ...m, still: true })));
    setOpen(false);
  };

  const last = messages[messages.length - 1];

  const goToCv = () => {
    close();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!open) {
    return (
      <button type="button" className="btn solid chat-launch" onClick={() => setOpen(true)}>
        {x.open} <span aria-hidden="true">✦</span>
      </button>
    );
  }

  return (
    <section className="chat" aria-label={x.title} onKeyDown={(e) => e.key === 'Escape' && close()}>
      <header>
        <h3 className="serif">{x.title}</h3>
        <button type="button" aria-label={x.close} onClick={close}>×</button>
      </header>
      <div className="chat-log" ref={log} data-lenis-prevent>
        <p className="chat-bot">{x.hello}</p>
        {messages.map((m, i) => (
          <p key={i} className={m.role === 'user' ? 'chat-user' : 'chat-bot'}>
            {m.role === 'assistant' && !m.still ? <Reveal text={m.content} onStep={toBottom} /> : m.content}
          </p>
        ))}
        {busy && last?.role === 'user' && (
          <p className="chat-bot chat-dots" aria-label={x.typing}><i /><i /><i /></p>
        )}
        {error && <p className="chat-bot" role="alert">{error}</p>}
        {messages.length === 0 && (
          <div className="chat-chips">
            {x.suggestions.map((s) => <button type="button" key={s} onClick={() => ask(s)}>{s}</button>)}
          </div>
        )}
      </div>
      <span className="sr-only" aria-live="polite">{!busy && last?.role === 'assistant' ? last.content : ''}</span>
      <form onSubmit={(e) => { e.preventDefault(); ask(draft); }}>
        <input ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={x.placeholder} aria-label={x.placeholder} maxLength={600} />
        <button type="submit" disabled={busy || !draft.trim()} aria-label={x.send}>↑</button>
      </form>
      <footer>
        <small>{x.note}</small>
        <button type="button" onClick={goToCv}>{x.cv} ↓</button>
      </footer>
    </section>
  );
}
