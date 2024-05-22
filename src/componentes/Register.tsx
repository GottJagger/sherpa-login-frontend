import React from 'react';
import '../css/register.css';
import IconEscalable from './IconEscalable';
import HtmlInput from './HtmlInput';
import SpanPoliticasPrivacidad from './SpanPoliticasPrivacidad';
import { NavLink } from 'react-router-dom';

function Register() {
  return (
    <div className='App__Register'>
      <IconEscalable />
      <h3 className='App__Register__TitleRegister'>
        Registrate
      </h3>
      <hr />
      <div className='App__Register__contInpRegister'>
        <form className='App__Register__contInpRegister__formRegister'>
          <HtmlInput type='text' value='Numero de Celular o correo Electronico' />
          <HtmlInput type='text' value='Nombre Completo' />
          <HtmlInput type='password' value='Contraseña' />
          <HtmlInput type='password' value='Confirma tu Contraseña' />
          <SpanPoliticasPrivacidad />
          <button>Registrate</button>
        </form>
      </div>
      <span className='App__Register__spanIniciarSesion'>¿Tienes una cuenta? <NavLink to='/'>Iniciar Sesíon</NavLink></span>
    </div>
  );
}

export default Register;