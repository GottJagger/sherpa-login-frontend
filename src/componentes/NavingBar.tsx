import React from 'react';
import "../css/navingBar.css";
import { useDispatch, useSelector } from 'react-redux';
import { ActiveNavBar } from '../actions/ActionMenus';

function NavingBar() {
  const barraNavegacionActive = useSelector((state: any) => state.menus.options);
  const dispatch = useDispatch();
  return (
    <div className={barraNavegacionActive ? 'App__contNavingBar__active' : 'App__contNavingBar'}
      onClick={(e) => {
        const target = e.target as HTMLTextAreaElement;
        if (target.className == "App__contNavingBar__active") {
          dispatch(ActiveNavBar(false));
        }
      }}>
      <div className={barraNavegacionActive ? 'App__contNavingBar__navingBar__active' : 'App__contNavingBar__navingBar'}>

      </div>
    </div>
  );
}

export default NavingBar;