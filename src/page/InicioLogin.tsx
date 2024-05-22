import React, { useEffect } from 'react';
import Banner from '../componentes/Banner'
import ContainerInpLogin from '../componentes/ContainerInpLogin'
import '../css/pageInicioLogin.css';
import { Outlet } from 'react-router-dom';

function InicioLogin() {

  return (
    <div className='App__inicioLogin'>
      <Banner />
      <Outlet />
    </div>
  );
}

export default InicioLogin;