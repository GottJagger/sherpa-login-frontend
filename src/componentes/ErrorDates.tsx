import React, { useEffect, useState } from 'react';
import '../css/errorDates.css';
import { useSelector } from 'react-redux';


function ErrorDates({ }) {
  const errorType = useSelector((state: any) => state.errorLogin.errorType);
  const [msgError, setMsgError] = useState('');

  useEffect(() => {
    if (errorType == 'Firebase: Error (auth/invalid-credential).') {
      setMsgError('El Usuario o la contraseña que ingresaste no coinciden. Encuentra tu cuenta e intentalo de nuevo.');
    }
    else if (errorType == 'Error: El NIT no coincide.') {
      setMsgError('Nit no encontrado, por favor verifique y intentelo de nuevo.');
    }
  }, [errorType])

  return (
    <>
      {
        errorType == '' ?
          null :
          <div className='App__containerInpLogin__contInp__errorDates'>
            <span>{msgError}</span>
          </div>
      }
    </>
  );
}

export default ErrorDates;