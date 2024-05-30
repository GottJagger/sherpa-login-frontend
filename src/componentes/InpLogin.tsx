import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import ErrorDates from './ErrorDates';
import InpLoginUsers from './InpLoginUsers';
import InpLoginCompany from './InpLoginCompany';

function InpLogin() {
  const navigate = useNavigate();
  const canActivate = useSelector((state: any) => state.auth.isAuthenticated);
  const [userOrCompany, setUserOrCompany] = useState('company');

  useEffect(() => {
    if (canActivate) {
      navigate('/InitialPageClient');
    }
  }, [canActivate, navigate]);

  return (
    <div className='App__containerInpLogin__contInp'>
      <div className='App__containerInpLogin__contInp__contBtnUserOrCompany'>
        <button className={userOrCompany === 'user' ? 'App__containerInpLogin__contInp__contBtnUserOrCompany__buttonActive' : ''} onClick={() => setUserOrCompany('user')}>Persona</button>
        <button className={userOrCompany === 'company' ? 'App__containerInpLogin__contInp__contBtnUserOrCompany__buttonActive' : ''} onClick={() => setUserOrCompany('company')}>Empresa</button>
      </div>
      {userOrCompany === 'user' ? <InpLoginUsers /> : <InpLoginCompany />}
      <hr />
      <ErrorDates />
      <NavLink to='get-password'>¿Olvidado tu contraseña?</NavLink>
    </div>
  );
}

export default InpLogin;
