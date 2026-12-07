import React, { forwardRef, useContext, useState } from 'react';
import { LangContext } from '../App';

export const CV_HREF = '/assets/cv/alejandro-mendoza.pdf';
// Sans destination configurée, le CV se télécharge directement : aucun lead n'est perdu.
export const LEAD_ENDPOINT = process.env.REACT_APP_LEAD_ENDPOINT;

const TEXT = {
  fr: {
    title: 'Recevoir mon CV', name: 'Nom', email: 'Email professionnel', company: 'Entreprise',
    send: 'Télécharger le CV', sending: 'Envoi…', close: 'Fermer', done: 'Merci, le téléchargement a commencé.',
    again: 'Relancer le téléchargement',
    privacy: 'Ces informations me servent uniquement à vous recontacter. Pour les faire supprimer :',
  },
  en: {
    title: 'Get my CV', name: 'Name', email: 'Work email', company: 'Company',
    send: 'Download CV', sending: 'Sending…', close: 'Close', done: 'Thanks, your download has started.',
    again: 'Download again',
    privacy: 'I only use this to get back to you. To have it deleted:',
  },
};

function download() {
  const a = document.createElement('a');
  a.href = CV_HREF;
  a.download = '';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

const CvForm = forwardRef(function CvForm(_, ref) {
  const { t, lang } = useContext(LangContext);
  const x = TEXT[lang];
  const [status, setStatus] = useState('idle');

  const submit = async (e) => {
    e.preventDefault();
    const { website, ...lead } = Object.fromEntries(new FormData(e.currentTarget));
    setStatus('sending');
    // `website` est un champ piège : seul un robot le remplit.
    if (!website) {
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 5000);
      try {
        const res = await fetch(LEAD_ENDPOINT, {
          method: 'POST',
          // text/plain : Google Apps Script ne répond pas au preflight CORS d'un envoi application/json.
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ ...lead, lang, source: 'portfolio-cv', date: new Date().toISOString() }),
          signal: abort.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } catch (err) {
        // Un recruteur ne doit jamais être bloqué : le CV part quand même.
        console.error('Lead non enregistré', err);
      } finally {
        clearTimeout(timer);
      }
    }
    download();
    setStatus('done');
  };

  return (
    <dialog ref={ref} className="cv-dialog" aria-labelledby="cv-title">
      <button type="button" className="cv-close" aria-label={x.close} onClick={() => ref.current.close()}>×</button>
      <h3 id="cv-title" className="serif">{x.title}</h3>
      {status === 'done' ? (
        <div className="cv-done" role="status">
          <span>{x.done}</span>
          <button type="button" className="btn" onClick={download}>{x.again} ↓</button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <label>{x.name}<input name="name" required autoComplete="name" maxLength={80} /></label>
          <label>{x.email}<input name="email" type="email" required autoComplete="email" maxLength={120} /></label>
          <label>{x.company}<input name="company" required autoComplete="organization" maxLength={120} /></label>
          <input name="website" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="btn solid" disabled={status === 'sending'}>
            {status === 'sending' ? x.sending : x.send} ↓
          </button>
          <small>{x.privacy} {t.contact.email}</small>
        </form>
      )}
    </dialog>
  );
});

export default CvForm;
