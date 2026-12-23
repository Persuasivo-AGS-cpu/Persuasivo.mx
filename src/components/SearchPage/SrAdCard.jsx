import React from 'react';
import { searchAd, searchPost, SEARCH_WA } from '../../data/searchPage';

// El anuncio como publicación. Es la otra cara de SrAdCard.
export function SrPost() {
  const [a, mark, b] = searchPost.art;
  return (
    <div className="sr-post">
      <p className="sr-post-by"><span className="sr-fav" aria-hidden="true">P</span><b>{searchPost.name}</b><small>{searchPost.label}</small></p>
      <div className="sr-post-art"><p>{a}<em>{mark}</em>{b}</p></div>
      <p className="sr-post-cta">{searchPost.cta}<span aria-hidden="true">→</span></p>
    </div>
  );
}

export function SrAdCard() {
  return (
    <article className="sr-ad" data-f="anuncio">
      <div className="sr-ad-clip">
        <div className="sr-ad-a">
          <cite className="sr-cite"><span className="sr-fav" aria-hidden="true">P</span>{searchAd.url}</cite>
          <h1 className="sr-title"><span className="sr-label">{searchAd.label} ·</span> {searchAd.title}</h1>
          <p className="sr-snippet">{searchAd.desc}</p>
          <a className="sr-btn" href={SEARCH_WA} target="_blank" rel="noopener noreferrer">{searchAd.cta}</a>
        </div>
        <div className="sr-ad-b" aria-hidden="true"><SrPost /></div>
      </div>
    </article>
  );
}
