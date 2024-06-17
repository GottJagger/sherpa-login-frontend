import { useState } from 'react';
import '../../../css/accessUser.css';
import { useSelector } from 'react-redux';

function AccessUser({ }) {
  const { email } = useSelector((state: any) => state.conexionesApi.dataPerson);
  const [change, setChange] = useState(false);

  return (
    <div className='App__initialPageClient__contOptionsUser__content__accessUser'>
      <h1 className='App__initialPageClient__contOptionsUser__content__accessUser__title'>Datos de acceso</h1>
      {/* <h3 className='App__initialPageClient__contOptionsUser__content__accessUser__subTitle'>Estos son tus datos de acceso</h3> */}
      <form action="" className='App__initialPageClient__contOptionsUser__content__accessUser__contForm'>
        <div className='App__initialPageClient__contOptionsUser__content__accessUser__contForm__contInp'>
          <label htmlFor="email">Email</label>
          <input type="text" id='email' defaultValue={email} onChange={(e) => e.target.value.length > 0 ? setChange(true) : setChange(false)} />
        </div>
        <div className='App__initialPageClient__contOptionsUser__content__accessUser__contForm__contInp'>
          <label htmlFor="pass">Nueva contraseña</label>
          <input type="password" id='pass' placeholder='Introduce contraseña nueva' onChange={(e) => e.target.value.length > 0 ? setChange(true) : setChange(false)} />
        </div>
        <button className={change ? 'App__initialPageClient__contOptionsUser__content__accessUser__contForm__submit__active'
          : 'App__initialPageClient__contOptionsUser__content__accessUser__contForm__submit'} onClick={(e) => {
            change ?
              e.preventDefault()
              : e.preventDefault();
          }}>Guardar cambios</button>
      </form>
      <h1 className='App__initialPageClient__contOptionsUser__content__accessUser__title'>Autenticación de 2 pasos </h1>
      <h3 className='App__initialPageClient__contOptionsUser__content__accessUser__subTitle'>
        Para aumentar la seguridad de tu cuenta puedes activar la autenticación en 2 pasos (2FA) con tu dispositivo móvil.
      </h3>
      <button className='App__initialPageClient__contOptionsUser__content__accessUser__ActiveThoSteps'>Activar</button>
    </div>
  );
}

export default AccessUser;