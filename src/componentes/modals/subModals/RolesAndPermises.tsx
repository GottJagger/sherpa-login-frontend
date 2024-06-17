import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../../../css/rolesAndPermises.css';
import React from 'react';

function RolesAndPermises({ }) {
  return (
    <div className='App__initialPageClient__contOptionsUser__content__rolesAndPermises'>
      <h1 className='App__initialPageClient__contOptionsUser__content__rolesAndPermises__title'>Roles y permisos</h1>
      <form action="" className='App__initialPageClient__contOptionsUser__content__rolesAndPermises__contForm'>
        <input type="text" placeholder='Buscar' />
        <button onClick={(e) => {
          e.preventDefault();

        }}><FontAwesomeIcon icon={faPlus} /> Añadir rol</button>
      </form>
    </div>
  );
}

export default RolesAndPermises;