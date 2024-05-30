// src/page/InitialPageClient.tsx
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import "../css/initialPageClient.css"
import Nav from '../componentes/Nav';
import ContLoader from '../componentes/ContLoader';
import Aside from '../componentes/Aside';
import WelcomeAlert from '../componentes/WelcomeAlert'; // Importa el componente de la alerta

function InitialPageClient() {
  const user = useSelector((state: any) => state.auth.user);
  const [showWelcomeAlert, setShowWelcomeAlert] = useState(false);

  const handleCloseWelcomeAlert = () => {
    setShowWelcomeAlert(false); // Función para cerrar el WelcomeAlert
  };

  useEffect(() => {
    if (user) {
      setShowWelcomeAlert(true); // Muestra la alerta cuando el usuario está definido
    }
  }, [user]); // <-- Dependencia de user para ejecutar el efecto

  return (
    <div className='App__initialPageClient'>
      <Nav />
      <div className='prueba'>
      <iframe
          src="https://lookerstudio.google.com/embed/reporting/25345b1c-7c6e-44dc-86b0-ec2a6c34feba/page/p_enx66ninfd"
          title="Looker Studio Dashboard"
          width="100%"
          height="100%"
          allowFullScreen
          sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        ></iframe>
      </div>
      <ContLoader />
      {showWelcomeAlert && <WelcomeAlert user={user} onClose={handleCloseWelcomeAlert} />} {/* Renderiza WelcomeAlert si showWelcomeAlert es true */}
    </div>    
  );
}

export default InitialPageClient;
