import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GetData } from '../actions/actionsApi';
import { reset } from 'colors';
import { NavLink, useNavigate } from 'react-router-dom';
import ErrorDates from './ErrorDates';

function InpLogin() {
  const [eventKey, setEventKey] = useState('');
  const [eventKey2, setEventKey2] = useState('');
  const myRef: any = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const canActivate = useSelector((state: any) => state.conexionesApi.validateAccess);
  const dateClient = useSelector((state: any) => state.conexionesApi.dataPerson);
  const MandarClient = () => { navigate('/InitialPageClient') };

  useEffect(() => {
    if (canActivate) {
      MandarClient();
    }
  }, [canActivate])

  return (
    <div className='App__containerInpLogin__contInp'>
      <form className='App__containerInpLogin__contInp__form' action="" method="" ref={myRef}>
        <input type="email" onChange={(e) => setEventKey(e.target.value)}
          placeholder='Telefono, Usuario o Correo electronico' />
        <span className={eventKey.length > 0 ? 'App__containerInpLogin__contInp__form__span1__active'
          : 'App__containerInpLogin__contInp__form__span1'}
        >Telefono, Usuario o Correo electronico</span>
        <input type="password" onChange={(e) => setEventKey2(e.target.value)} placeholder='Contraseña' />
        <span className={eventKey2.length > 0 ? 'App__containerInpLogin__contInp__form__span2__active'
          : 'App__containerInpLogin__contInp__form__span2'}>Contraseña</span>
        <button onClick={(e) => {
          e.preventDefault();
          dispatch(GetData({
            name: eventKey,
            pass: eventKey2
          }));
          setEventKey('');
          setEventKey2('');
          myRef.current.reset();
        }}>Iniciar sesión</button>
      </form>
      <hr />
      <ErrorDates />
      <NavLink to='get-password'>¿Olvidado tu contraseña?</NavLink>
    </div>
  );
}

export default InpLogin;