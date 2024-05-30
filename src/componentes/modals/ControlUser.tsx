import React from 'react';
import '../../css/controlUser.css'
import { useDispatch, useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { ActiveControlUser } from '../../actions/ActionMenus';
import { NavLink, Outlet } from 'react-router-dom';

function ControlUser({ }) {
  const controlUser = useSelector((state: any) => state.menus.controlUser);
  const dispatch = useDispatch()

  return (
    <div className={controlUser ? 'App__initialPageClient__controlUser__active'
      : 'App__initialPageClient__controlUser'}>
      <div className='App__initialPageClient__controlUser__btnBack'>
        <a onClick={() => dispatch(ActiveControlUser(false))}><FontAwesomeIcon icon={faXmark} /></a>
      </div>
      <div className='App__initialPageClient__controlUser__content'>
        <h1 className='App__initialPageClient__controlUser__content__title'>Gestión de usuarios</h1>

        <div className='App__initialPageClient__controlUser__content__navingBar'>
          <NavLink className={({ isActive }) =>
          (isActive ? 'App__initialPageClient__controlUser__content__navingBar__linkActive'
            : 'App__initialPageClient__controlUser__content__navingBar__linkNoActive')}
            to='showUsers'>Usuarios</NavLink>
          {/* <NavLink className={({ isActive }) =>
          (isActive ? 'App__initialPageClient__controlUser__content__navingBar__linkActive'
            : 'App__initialPageClient__controlUser__content__navingBar__linkNoActive')}
            to='rolesAndPermises'>Roles y permisos</NavLink> */}
        </div>
        <Outlet/>
      </div>
    </div>
  );
}

export default ControlUser;