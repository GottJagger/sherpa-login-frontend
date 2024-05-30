import React, { useEffect } from 'react';
import '../../css/options.css';
import { useDispatch, useSelector } from 'react-redux';
import { GetData, ValidateAccess } from '../../actions/actionsApi';
import { ActiveControlUser, ActiveOptions, ActiveOptionsUser } from '../../actions/ActionMenus';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightToBracket, faGear, faMoneyBill, faShield } from '@fortawesome/free-solid-svg-icons';

function PreviewUser({ }) {
  const options = useSelector((state: any) => state.menus.options);
  const dispatch = useDispatch();

  return (
    <div className={options ? 'App__initialPageClient__contNav__Options__active'
      : 'App__initialPageClient__contNav__Options'}>
      <NavLink to='editUser' onClick={() => {
        dispatch(ActiveOptions(false));
        dispatch(ActiveOptionsUser(true));
      }}><FontAwesomeIcon icon={faGear} /> Ajustes de cuenta</NavLink>
      <NavLink to='showUsers' onClick={() => {
        dispatch(ActiveOptions(false));
        dispatch(ActiveControlUser(true));
      }}><FontAwesomeIcon icon={faShield} /> Gestion de usuarios</NavLink>
      {/* <NavLink to='planYfacturas' onClick={() => {
        dispatch(ActiveOptions(false));
        dispatch(ActiveOptionsUser(true));
      }}>
        <FontAwesomeIcon icon={faMoneyBill} /> Plan de facturación</NavLink> */}
      <hr />
      <button onClick={() => {
        dispatch(GetData({}));
        dispatch(ValidateAccess(false));
        dispatch(ActiveOptions(false));
      }}><FontAwesomeIcon icon={faArrowRightToBracket} /> Cerrar Sesión</button>
    </div>
  );
}

export default PreviewUser;