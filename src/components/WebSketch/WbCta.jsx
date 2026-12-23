import React from 'react';
import SketchBox from '../Sketch/SketchBox';
import SketchButton from '../Sketch/SketchButton';
import { WEB_WA } from '../../data/webSketch';

// La página termina donde empieza un proyecto: en un boceto en blanco.
export default function WbCta() {
  return (
    <SketchBox as="section" seed={91} className="wb-cta">
      <h2>La tuya empieza con un boceto.</h2>
      <p>Cuéntanos qué vendes y a quién. De ahí sale el primer trazo.</p>
      <SketchButton href={WEB_WA} seed={92} large>Cotizar por WhatsApp</SketchButton>
    </SketchBox>
  );
}
