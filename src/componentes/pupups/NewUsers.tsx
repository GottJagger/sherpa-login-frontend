import React from 'react';
import '../../css/newUsers.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

function NewUsers({ active, desactivated }: any) {
  return (
    <div className={active ? 'App__initialPageClient__contOptionsUser__content__showUser__newUsers__active'
      : 'App__initialPageClient__contOptionsUser__content__showUser__newUsers'} onClick={(e) => {
        const target = e.target as HTMLTextAreaElement;
        target.className == 'App__initialPageClient__contOptionsUser__content__showUser__newUsers__active' ? desactivated() : null
      }}>
      <div className='App__initialPageClient__contOptionsUser__content__showUser__newUsers__contInpNewUser'>
        <button className='App__initialPageClient__contOptionsUser__content__showUser__newUsers__contInpNewUser__btnClose' onClick={() => desactivated()}>
          <FontAwesomeIcon icon={faXmark} />
        </button>
        <h1 className='App__initialPageClient__contOptionsUser__content__showUser__newUsers__contInpNewUser__title'>Añadir usuario</h1>
        <form action="App__initialPageClient__contOptionsUser__content__showUser__newUsers__contInpNewUser__contform">
          <div className='App__initialPageClient__contOptionsUser__content__showUser__newUsers__contInpNewUser__contform__contInp'>
            <label htmlFor="name">Nombres</label>
            <input type="text" id='name' required />
          </div>
          <div className='App__initialPageClient__contOptionsUser__content__showUser__newUsers__contInpNewUser__contform__contInp'>
            <label htmlFor="email">Email</label>
            <input type="text" id='email' required />
          </div>
          <div className='App__initialPageClient__contOptionsUser__content__showUser__newUsers__contInpNewUser__contform__contInp'>
            <label htmlFor="password">Contraseña</label>
            <input type="text" id='password' required />
          </div>
          <button className='App__initialPageClient__contOptionsUser__content__showUser__newUsers__contInpNewUser__contform__btnsubmit'>Continuar</button>
        </form>
      </div>
    </div>
  );
}

export default NewUsers;