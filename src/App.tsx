// src/App.tsx
import './App.css'
import React, { useEffect } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import InicioLogin from './page/InicioLogin';
import Register from './componentes/Register';
import ContainerInpLogin from './componentes/ContainerInpLogin';
import InitialPageClient from './page/InitialPageClient';
import ProtectiveRoute from './componentes/utils/ProtectiveRoute';
import GetPassword from './componentes/GetPassword';
import { onAuthStateChanged } from "firebase/auth";
import { auth, db, doc, getDoc } from './firebase';
import { loginSuccess, logout } from './actions/authActions';
import PlanYFacturas from './componentes/modals/subModals/PlanYFacturas';
import AccessUser from './componentes/modals/subModals/AccessUser';
import EditUser from './componentes/modals/subModals/EditUser';
import ShowUsers from './componentes/modals/subModals/ShowUsers';
import RolesAndPermises from './componentes/modals/subModals/RolesAndPermises';
import { GetData } from './actions/actionsApi';

function App() {
  const dispatch = useDispatch();
  const canActivate = useSelector((state: any) => state.auth.isAuthenticated);

  useEffect(() => {
    onAuthStateChanged(auth, (user: any) => {
      onAuthStateChanged(auth, (dateUser: any) => {
        getDoc(doc(db, "company", dateUser.uid)).then((e: any) => {
          dispatch(GetData(e.data()));
        })
      })
      if (user) {
        dispatch(loginSuccess({ uid: user.uid, email: user.email }));
      } else {
        dispatch(logout());
      }
    });
  }, [dispatch]);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path='/' element={<InicioLogin />} >
            <Route index element={<ContainerInpLogin />} />
            <Route path='/register' element={<Register />} />
            <Route path='/get-password' element={<GetPassword />} />
          </Route>
          <Route element={<ProtectiveRoute canActivate={canActivate} />}>
            <Route path='InitialPageClient' element={<InitialPageClient />}>
              <Route path='editUser' element={<EditUser />} />
              <Route path='accessUser' element={<AccessUser />} />
              <Route path='planYfacturas' element={<PlanYFacturas />} />
              <Route path='showUsers' element={<ShowUsers />} />
              <Route path='rolesAndPermises' element={<RolesAndPermises />} />
            </Route>
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
