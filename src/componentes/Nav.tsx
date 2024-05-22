import React from 'react';
import { faBars, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import "../css/nav.css";
import { useDispatch, useSelector } from 'react-redux';
import { ActiveNavBar, ActivePreviewUser } from '../actions/ActionMenus';
import PreviewUser from './PreviewUser';

function Nav() {
  const dispatch = useDispatch();
  const previewUser = useSelector((state: any) => state.menus.previewUser);
  return (
    <div className='App__initialPageClient__contNav'>
      <div className='App__initialPageClient__contNav__cont1'>
        <div className='App__initialPageClient__contNav__cont1__contBtnBars' onClick={() => dispatch(ActiveNavBar(true))}>
          <FontAwesomeIcon className='App__initialPageClient__contNav__cont1__contBtnBars__btnBars' icon={faBars} />
        </div>
        <img src="https://www.escalabledigital.co/wp-content/uploads/2023/03/logo-escalable-main.png" alt="Scalable" />
      </div>
      <div className='App__initialPageClient__contNav__cont2'>
        <div className='App__initialPageClient__contNav__cont2__contBtnBars' onClick={(e) =>dispatch(ActivePreviewUser(!previewUser))}>
          <FontAwesomeIcon className='App__initialPageClient__contNav__cont2__contBtnBars__btnUser' icon={faUser} />
        </div>
      </div>
      <PreviewUser />
    </div>
  );
}

export default Nav;