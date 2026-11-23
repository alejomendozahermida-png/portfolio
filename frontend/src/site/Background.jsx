import React, { useContext } from 'react';
import { LangContext } from '../App';

function Row({ item }) {
  return (
    <details className="row">
      <summary>
        <span className="r-year">{item.year}</span>
        <span className="r-title">
          {item.title}
          {(item.current || item.upcoming) && <span className="r-now" aria-hidden="true" />}
        </span>
        <span className="r-org">{item.organization}</span>
        <span className="r-plus" aria-hidden="true">+</span>
      </summary>
      <div className="r-body">
        <p>{item.description}</p>
        {item.marketingInsight && <p className="r-insight">{item.marketingInsight}</p>}
        <p style={{ fontSize: 13 }}>{item.location}</p>
      </div>
    </details>
  );
}

export default function Background() {
  const { t } = useContext(LangContext);
  const { experience } = t;
  const jobs = experience.items.filter((i) => i.type === 'job');
  const education = experience.items.filter((i) => i.type !== 'job');

  const tracks = [
    { title: experience.jobsTitle, items: jobs },
    { title: experience.educationTitle, items: education },
  ];

  return (
    <section id="background" className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{t.hero.backgroundLabel}</span>
        </div>
        {tracks.map((track) => (
          <div className="track" key={track.title}>
            <div className="track-head">
              <h3 className="serif">{track.title}</h3>
              <span className="eyebrow">{String(track.items.length).padStart(2, '0')}</span>
            </div>
            {track.items.map((item) => (
              <Row key={`${item.year}-${item.title}`} item={item} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
