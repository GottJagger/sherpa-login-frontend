import React from 'react';
import { faBars, faUser, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import "../css/nav.css";
import { useDispatch, useSelector } from 'react-redux';
import { ActiveOptions } from '../actions/ActionMenus';

import OptionsUser from './modals/OptionsUser';
import Options from './modals/Options';
import ControlUser from './modals/ControlUser';

function Nav() {
  const dispatch = useDispatch();
  const options = useSelector((state: any) => state.menus.options);

  return (
    <div className='App__initialPageClient__contNav'>
      <div className='App__initialPageClient__contNav__cont1'>
        {/* <div className='App__initialPageClient__contNav__cont1__contBtnBars' onClick={() => dispatch(ActiveNavBar(true))}>
          <FontAwesomeIcon className='App__initialPageClient__contNav__cont1__contBtnBars__btnBars' icon={faBars} />
        </div> */}
        <img src="https://e-scalable.com/wp-content/uploads/2024/02/logo-blanco.png" alt="Scalable" />
      </div>
      <div className='App__initialPageClient__contNav__cont2'>
        <div className='App__initialPageClient__contNav__cont2__contBtnBars' onClick={(e) => dispatch(ActiveOptions(!options))}>
          <FontAwesomeIcon className='App__initialPageClient__contNav__cont2__contBtnBars__btnOptions' icon={!options
            ? faBars
            : faXmark} />
        </div>
      </div>
      <Options />
      <OptionsUser />
      <ControlUser/>
    </div>
  );
}

export default Nav;