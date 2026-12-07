import React, { useContext, useEffect, useRef, useState } from 'react';
import { LangContext } from '../App';

const TEXT = {
  fr: {
    open: 'Poser une question', title: 'Alejandro, version IA', close: 'Fermer', send: 'Envoyer',
    hello: 'Bonjour, moi c’est Alejandro, en version IA. Posez-moi vos questions sur mon parcours et mes projets.',
    placeholder: 'Votre question', typing: 'Réponse en cours…', cv: 'Télécharger le CV',
    note: 'Réponses générées par IA, elles peuvent contenir des erreurs.',
    rate: 'Trop de messages d’un coup. Réessayez dans une minute.',
    error: 'Je n’arrive pas à répondre pour le moment. Vous pouvez m’écrire :',
    suggestions: ['Quelle alternance cherchez-vous ?', 'Qu’avez-vous construit avec l’IA ?', 'Quelles sont vos compétences data ?'],
  },
  en: {
    open: 'Ask a question', title: 'Alejandro, AI version', close: 'Close', send: 'Send',
    hello: 'Hi, I’m Alejandro, the AI version. Ask me about my background and projects.',
    placeholder: 'Your question', typing: 'Writing…', cv: 'Download CV',
    note: 'AI-generated answers, they may contain mistakes.',
    rate: 'Too many messages at once. Try again in a minute.',
    error: 'I can’t answer right now. You can email me:',
    suggestions: ['What kind of role are you looking for?', 'What have you built with AI?', 'What are your data skills?'],
  },
};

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
  useEffect(() => { log.current?.scrollTo(0, log.current.scrollHeight); }, [messages, busy, error]);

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
        body: JSON.stringify({ messages: next }),
      });
      if (res.status === 429) return setError(x.rate);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { reply } = await res.json();
      setMessages([...next, { role: 'assistant', content: reply }]);
    } catch (err) {
      console.error('Assistant indisponible', err);
      setError(`${x.error} ${t.contact.email}`);
    } finally {
      setBusy(false);
    }
  };

  const goToCv = () => {
    setOpen(false);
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
    <section className="chat" aria-label={x.title} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <header>
        <h3 className="serif">{x.title}</h3>
        <button type="button" aria-label={x.close} onClick={() => setOpen(false)}>×</button>
      </header>
      <div className="chat-log" ref={log} aria-live="polite" data-lenis-prevent>
        <p className="chat-bot">{x.hello}</p>
        {messages.map((m, i) => (
          <p key={i} className={m.role === 'user' ? 'chat-user' : 'chat-bot'}>{m.content}</p>
        ))}
        {busy && <p className="chat-bot">{x.typing}</p>}
        {error && <p className="chat-bot" role="alert">{error}</p>}
        {messages.length === 0 && (
          <div className="chat-chips">
            {x.suggestions.map((s) => <button type="button" key={s} onClick={() => ask(s)}>{s}</button>)}
          </div>
        )}
      </div>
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
