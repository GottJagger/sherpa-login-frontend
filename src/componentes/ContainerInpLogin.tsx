import React from 'react';
import '../css/containerInpLogin.css';
import InpLogin from './InpLogin';
import { NavLink } from 'react-router-dom';

function ContainerInpLogin() {
  return (
    <div className='App__containerInpLogin'>
      <div className='App__containerInpLogin__contImg'>
        <img src="https://www.escalabledigital.co/wp-content/uploads/2023/03/logo-escalable-main.png" alt="Scalable" />
      </div>
      <InpLogin />
      <div className='App__containerInpLogin__divRegister'>
        <span>¿No tienes una cuenta? <NavLink to='register'> Registrate</NavLink></span>
      </div>
    </div>
  );
}

export default ContainerInpLogin;