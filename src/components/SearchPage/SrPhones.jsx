import React from 'react';
import { searchPhones } from '../../data/searchPage';

const Skeleton = () => <div className="sr-skel" aria-hidden="true"><p><i /><i /></p><div /><p><i /><i /></p></div>;

// Tres personas viendo sus publicaciones; el anuncio solo entra con quien tiene el perfil.
export default function SrPhones({ post }) {
  return (
    <div className="sr-phones">
      {searchPhones.map((label, i) => (
        <figure key={i} className={`sr-phone${i === 1 ? ' sr-phone--ok' : ''}`}>
          <div className="sr-screen">
            <div className="sr-reel" style={{ '--i': i }}>
              <Skeleton />
              {i === 1 ? <div className="sr-slot">{post}</div> : <Skeleton />}
              <Skeleton />
            </div>
          </div>
          <figcaption>{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
