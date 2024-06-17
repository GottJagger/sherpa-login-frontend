import React from 'react';
import '../css/containerInpLogin.css';
import InpLogin from './InpLogin';
import { NavLink } from 'react-router-dom';
import IconEscalable from './IconEscalable';

function ContainerInpLogin() {
  return (
    <div className='App__containerInpLogin'>
      <IconEscalable/>
      <InpLogin />
      <div className='App__containerInpLogin__divRegister'>
        <span>¿No tienes una cuenta? <NavLink to='register'> Registrate</NavLink></span>
      </div>
    </div>
  );
}

export default ContainerInpLogin;