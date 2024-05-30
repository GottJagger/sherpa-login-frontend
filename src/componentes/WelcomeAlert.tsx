// src/componentes/WelcomeAlert.tsx
import React from 'react';
import '../css/WelcomeAlert.css';

interface Props {
  user: any;
  onClose: () => void; // Función para cerrar el popup
}

const WelcomeAlert: React.FC<Props> = ({ user, onClose }) => {
  if (!user) return null; // No renderizar si el usuario no está definido

  return (
    <div className="welcome-alert-overlay">
      <div className="welcome-alert">
        <button className="close-btn" onClick={onClose}>X</button> {/* Botón de cerrar */}
        <p className="welcome-message">¡Bienvenido, {user.email}!</p>
      </div>
    </div>
  );
}

export default WelcomeAlert;
