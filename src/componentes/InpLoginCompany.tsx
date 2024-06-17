import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginCompany } from './userServices';
import { GetData, ValidateAccess } from "../actions/actionsApi";
import { loginSuccess } from '../actions/authActions';
import { ActiveOptions } from '../actions/ActionMenus';
import { ActiveErrorLogin } from '../actions/ActionErrorLogin';
import { auth, signOut } from '../firebase';

function InpLoginCompany() {
  const myRef: any = useRef();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nit, setNit] = useState('');
  const dispatch = useDispatch();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginCompany(email, password, nit);
      // dispatch(GetData({ email, password, nit }));
      dispatch(ActiveOptions(false));
      dispatch(ActiveErrorLogin(''));
    } catch (error: any) {
      dispatch(ActiveErrorLogin(error.message));
      // alert(`Error iniciando sesión: ${error.message}`);
    }
  };

  return (
    <form className='App__containerInpLogin__contInp__form' onSubmit={(e) => handleLogin(e)} ref={myRef}>
      <input type="email" onChange={(e) => setEmail(e.target.value)} placeholder='Correo Electrónico' required />
      <input type="text" onChange={(e) => setNit(e.target.value)} placeholder='Nit de la empresa' required />
      <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder='Contraseñas' required />
      <button type="submit">Iniciar sesión</button>
    </form>
  );
}

export default InpLoginCompany;
