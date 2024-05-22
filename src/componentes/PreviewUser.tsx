import React from 'react';
import '../css/previewUser.css';
import { useDispatch, useSelector } from 'react-redux';
import { GetData, ValidateAccess } from '../actions/actionsApi';
import { ActivePreviewUser } from '../actions/ActionMenus';

function PreviewUser({ }) {
  const previewUser = useSelector((state: any) => state.menus.previewUser);
  const dispatch = useDispatch()
  return (
    <div className={previewUser ? 'App__initialPageClient__contNav__ContPreviewUser__active'
      : 'App__initialPageClient__contNav__ContPreviewUser'}>
      <button onClick={() => {
        dispatch(GetData({}));
        dispatch(ValidateAccess(false));
        dispatch(ActivePreviewUser(false));
      }}>Cerrar Sección</button>
    </div>
  );
}

export default PreviewUser;