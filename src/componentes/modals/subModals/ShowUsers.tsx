import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import '../../../css/showUsers.css';
import NewUsers from '../../pupups/NewUsers';

function ShowUsers({ }) {
  const [activatePopup, setActivatePopup] = useState(false);

  return (
    <div className='App__initialPageClient__contOptionsUser__content__showUser'>
      <h1 className='App__initialPageClient__contOptionsUser__content__showUser__title'>Agregar nuevos usuarios</h1>
      <form action="" className='App__initialPageClient__contOptionsUser__content__showUser__contForm'>
        <input type="text" placeholder='Buscar' />
        <select name="" id="">
          <option>Cualquier marca</option>
          <option defaultValue="Hola mundo">Hola mundo</option>
        </select>
        <button onClick={(e) => {
          e.preventDefault();
          setActivatePopup(!activatePopup);
        }}><FontAwesomeIcon icon={faPlus} /> Añadir usuario</button>
      </form>
      <NewUsers active={activatePopup} desactivated={()=>setActivatePopup(false)} />
    </div>
  );
}

export default ShowUsers;