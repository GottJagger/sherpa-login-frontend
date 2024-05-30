import React from 'react';
import '../../css/optionsUser.css';
import { NavLink, Outlet } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { ActiveOptionsUser } from '../../actions/ActionMenus';

function OptionsUser({ }) {
  const optionsUser = useSelector((state: any) => state.menus.optionsUser);
  const dispatch = useDispatch();

  return (
    <div className={optionsUser ? 'App__initialPageClient__contOptionsUser__active'
      : 'App__initialPageClient__contOptionsUser'} >
      <div className='App__initialPageClient__contOptionsUser__btnBack'>
        <a onClick={() => dispatch(ActiveOptionsUser(false))}><FontAwesomeIcon icon={faXmark} /></a>
      </div>
      <div className='App__initialPageClient__contOptionsUser__content'>
        <h1 className='App__initialPageClient__contOptionsUser__content__title'>Ajustes</h1>

        <div className='App__initialPageClient__contOptionsUser__content__navingBar'>
          <NavLink className={({ isActive }) =>
          (isActive ? 'App__initialPageClient__contOptionsUser__content__navingBar__linkActive'
            : 'App__initialPageClient__contOptionsUser__content__navingBar__linkNoActive')}
            to='editUser'>Cuenta</NavLink>
          {/* <NavLink className={({ isActive }) =>
          (isActive ? 'App__initialPageClient__contOptionsUser__content__navingBar__linkActive'
            : 'App__initialPageClient__contOptionsUser__content__navingBar__linkNoActive')}
            to='accessUser'>Acceso</NavLink>
          <NavLink className={({ isActive }) =>
          (isActive ? 'App__initialPageClient__contOptionsUser__content__navingBar__linkActive'
            : 'App__initialPageClient__contOptionsUser__content__navingBar__linkNoActive')}
            to='planYfacturas'>Plan y facturación</NavLink> */}
        </div>
        
        <Outlet />
      </div>
    </div>
  );
}

export default OptionsUser;