// src/componentes/WelcomeAlert.tsx
import React from 'react';
import '../css/WelcomeAlert.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { useSelector } from 'react-redux';

interface Props {
  onClose: () => void; // Función para cerrar el popup
  active: boolean
}

const WelcomeAlert: React.FC<Props> = ({ onClose, active }) => {
  const dataUser = useSelector((state: any) => state.conexionesApi.dataPerson);
  if (!dataUser) return null; // No renderizar si el usuario no está definido
  
  return (
    <div className="welcome-alert-overlay" onClick={(e) => {
      const target = e.target as HTMLTextAreaElement;
      if (target.className == 'welcome-alert-overlay') {
        onClose();
      }
    }}>
      <div className="welcome-alert">
        <button className="close-btn" onClick={onClose}><FontAwesomeIcon icon={faXmark} /></button> {/* Botón de cerrar */}
        <p className="welcome-message">¡Bienvenido, {dataUser.fullName}!</p>
      </div>
    </div>
  );
}

export default WelcomeAlert;
