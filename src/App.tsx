import './App.css'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import InicioLogin from './page/InicioLogin'
import Register from './componentes/Register'
import ContainerInpLogin from './componentes/ContainerInpLogin'
import InitialPageClient from './page/InitialPageClient';
import { useSelector } from 'react-redux'
import ProtectiveRoute from './componentes/utils/ProtectiveRoute'
import { peticion } from './script/api'
import GetPassword from './componentes/GetPassword'

function App() {
  peticion();
  const canActivate = useSelector((state: any) => state.conexionesApi.validateAccess);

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
            <Route path='InitialPageClient' element={<InitialPageClient />} />
          </Route>
        </Routes>
      </div>
    </Router>
  )
}

export default App
