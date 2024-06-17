import React from 'react';
import '../css/getPassword.css';
import HtmlInput from './HtmlInput';
import { NavLink } from 'react-router-dom';
import IconEscalable from './IconEscalable';

function GetPassword({ }) {
  return (
    <div className='App__GetPassword'>
      <IconEscalable/>
      <h4 className='App__GetPassword__title'>
        ¿Tienes problemas para iniciar sesión?
      </h4>
      <span className='App__GetPassword__subTitle'>
        Ingresa tu correo electrónico, teléfono
        o nombre de usuario y te enviaremos un
        enlace para que recuperes el acceso a tu cuenta.
      </span>
      <form action="" method="post" className='App__GetPassword__contInp'>
        <HtmlInput value='Correo Electronico, teléfono o usuario' type='text' />
        <button onClick={(e) => {
          e.preventDefault();
        }}>
          Enviar Enlace de inicio de sesión
        </button>
      </form>
      <hr className='App__GetPassword__separador' />
      <NavLink className='App__GetPassword__goRegister' to='/register'>Crear cuenta nueva</NavLink>
      <hr />
      <NavLink className='App__GetPassword__goHome' to='/'>Volver al inicio de sessión</NavLink>
    </div>
  );
}

export default GetPassword;