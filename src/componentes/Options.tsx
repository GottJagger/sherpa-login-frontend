import React from 'react';
import '../css/options.css';
import { useDispatch, useSelector } from 'react-redux';
import { GetData, ValidateAccess } from '../actions/actionsApi';
import { logout } from '../actions/authActions';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightToBracket, faGear, faShield } from '@fortawesome/free-solid-svg-icons';
import { auth, signOut } from '../firebase';


function PreviewUser() {
  const previewUser = useSelector((state: any) => state.menus.options);
  const dispatch = useDispatch();

  return (
    <div className={previewUser ? 'App__initialPageClient__contNav__Options__active' : 'App__initialPageClient__contNav__Options'}>
      <NavLink to="#"><FontAwesomeIcon icon={faGear} /> Ajustes de cuenta</NavLink>
      <NavLink to="#"><FontAwesomeIcon icon={faShield} /> Gestion de usuarios</NavLink>
      <hr />
      <button onClick={() => {
        dispatch(logout());
        signOut(auth).then(()=>{
          console.log('session cerrada');
        }).catch(()=>{
          console.log('Error');
        });
      }}><FontAwesomeIcon icon={faArrowRightToBracket} /> Cerrar Sesión</button>
    </div>
  );
}

export default PreviewUser;
