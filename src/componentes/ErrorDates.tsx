import React from 'react';
import '../css/errorDates.css';
import { useSelector } from 'react-redux';


function ErrorDates({ }) {
  const dataClient = useSelector((state: any) => state.conexionesApi.dataPerson);
  const canActivate = useSelector((state: any) => state.conexionesApi.validateAccess);
  return (
    <>
      {
        dataClient.name && dataClient.pass ?
          canActivate ? null : null
          :
          null
      }
      {
        dataClient.name && dataClient.pass ?
          !canActivate ?
            <div className='App__containerInpLogin__contInp__errorDates'>
              <span>El Usuario o la contraseña que ingresaste no coinciden.
                <b> Encuentra tu cuenta e intentalo de nuevo.</b>
              </span>
            </div>
            : null
          : null
      }
      {
        dataClient.name && !dataClient.pass ?
          !canActivate ?
            <div className='App__containerInpLogin__contInp__errorDates'>
              <span>Por favor Ingresar la <b>Contraseña.</b></span>
            </div>
            : null
          : null
      }
      {
        dataClient.name == '' && dataClient.pass == '' ?
          !canActivate ?
            <div className='App__containerInpLogin__contInp__errorDates'>
              <span>Por favor Ingresar los datos <b>Correspondientes.</b></span>
            </div>
            : null
          : null
      }
      {
        !dataClient.name && dataClient.pass ?
          !canActivate ?
            <div className='App__containerInpLogin__contInp__errorDates'>
              <span>Por favor Ingresar tu <b>Usuario.</b></span>
            </div>
            : null
          : null
      }
    </>
  );
}

export default ErrorDates;