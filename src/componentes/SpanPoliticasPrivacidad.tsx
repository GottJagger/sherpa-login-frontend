import React from 'react';
import '../css/spanPoliticasPrivacidad.css';

function SpanPoliticasPrivacidad() {
  return (
    <div className='App__Register__contSpan'>
      <span>
        Es posible que las personas que usan nuestro servicio hayan subido tu información de contacto.
        <a href="#">Mas información.</a>
      </span>
      <br />
      <br />
      <span>Al registrate, aceptas nuestras <a href="#">Condiciones, </a>
        <a href="#">Politica de privacidad </a>
        y la
        <a href="#"> Politica de cookies. </a>
      </span>
    </div>
  );
}

export default SpanPoliticasPrivacidad;