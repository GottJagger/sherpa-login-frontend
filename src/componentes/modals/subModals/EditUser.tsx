import React, { useState } from 'react';
import '../../../css/editUser.css';
import { onAuthStateChanged } from "firebase/auth";
import { auth, db, doc, getDoc } from '../../../firebase';


function EditUser({ }) {
  const [activeButtonResumen, setActiveButtonResumen] = useState(false);
  const [user, setUser] = useState(Object);

  onAuthStateChanged(auth, (user: any) => {
    getDoc(doc(db, "company", user.uid)).then((e: any) => {
      setUser(e.data());
    })
  })

  return (
    <div className='App__initialPageClient__contOptionsUser__content__editUser'>
      <h1 className='App__initialPageClient__contOptionsUser__content__editUser__title'>Datos Personales</h1>
      <form action="" className='App__initialPageClient__contOptionsUser__content__editUser__contForm'>
        <div className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contInp'>
          <label htmlFor="name">Nombres</label>
          <input type="text" id='name' defaultValue={user.fullName}/>
        </div>
        <div className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contInp'>
          <label htmlFor="email">Correo</label>
          <input type="text" id='email' defaultValue={user.email} />
        </div>
        <div className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contInp'>
          <label htmlFor="numPhone">Telefono</label>
          <input type="text" id='numPhone' defaultValue={user.phone} />
        </div>
        <div className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contInp'>
          <label htmlFor="nit">Nit de la empresa</label>
          <input type="text" id='nit' defaultValue={user.nit} />
        </div>
        <div className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contInp'>
          <label htmlFor="razon">Razón social</label>
          <input type="text" id='razon' defaultValue={user.razonSocial} />
        </div>
        <div className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contInp'>
          <label htmlFor="direccion">Dirección de la empresa</label>
          <input type="text" id='direccion' defaultValue={user.direccion} />
        </div>
        {/* <h1 className='App__initialPageClient__contOptionsUser__content__editUser__contForm__title'>Resumen Mensual</h1>
        <div className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contBtnCheck' onClick={() => setActiveButtonResumen(!activeButtonResumen)}>
          <h3 className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contBtnCheck__title'>Recibir el resumen mensual:</h3>
          <label className={activeButtonResumen ? 'App__initialPageClient__contOptionsUser__content__editUser__contForm__contBtnCheck__lblSwitch__active' :
            'App__initialPageClient__contOptionsUser__content__editUser__contForm__contBtnCheck__lblSwitch'}>
            <div className={activeButtonResumen ? 'App__initialPageClient__contOptionsUser__content__editUser__contForm__contBtnCheck__lblSwitch__circle__active'
              : 'App__initialPageClient__contOptionsUser__content__editUser__contForm__contBtnCheck__lblSwitch__circle'}></div>
          </label>
        </div>
        <div className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contInp'>
          <label htmlFor="email">E-mail personalizado para el resumen mensual</label>
          <input type='email' placeholder='Email' id='email' />
        </div> */}
        <div className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contBtn'>
          <button className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contBtn__btnRemoveAccount'>Eliminar cuenta</button>
          <button className='App__initialPageClient__contOptionsUser__content__editUser__contForm__contBtn__btnSubmit'>Guardar cambios</button>
        </div>
      </form>
    </div>
  );
}

export default EditUser;