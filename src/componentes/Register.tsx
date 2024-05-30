// Register.tsx
import React, { useState } from 'react';
import '../css/register.css';
import IconEscalable from './IconEscalable';
import SpanPoliticasPrivacidad from './SpanPoliticasPrivacidad';
import { NavLink, useNavigate } from 'react-router-dom';
import { registerCompany } from './userServices'; // Importa la función de registro

function Register() {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [nit, setNit] = useState('');
  const [razonSocial, setRazonSocial] = useState('');
  const [direccion, setDireccion] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden"); // Muestra una alerta al usuario
      return;
    }

    try {
      await registerCompany(email, password, fullName, phone, direccion, razonSocial, nit);
      navigate('/'); // Redirige al usuario a la página de inicio o donde prefieras
    } catch (error: any) {
      alert(`Error registrando al usuario: ${error.message}`); // Muestra una alerta al usuario con el mensaje de error
      console.error("Error registrando al usuario: ", error);
    }
  };

  return (
    <div className='App__Register'>
      <IconEscalable />
      <h3>Registrate</h3>
      <hr />
      <div className='App__Register__contInpRegister'>
        <form className='App__Register__contInpRegister__formRegister' onSubmit={handleSubmit}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo Electrónico" required />
          <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Nombre Completo de la empresa" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" required />
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirma tu Contraseña" required />
          <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Teléfono" required />
          <input type="number" value={nit} onChange={(e) => setNit(e.target.value)} placeholder="Nit de la empresa" required />
          <input type="text" value={razonSocial} onChange={(e) => setRazonSocial(e.target.value)} placeholder="Razón social" required />
          <input type="text" value={direccion} onChange={(e) => setDireccion(e.target.value)} placeholder="Dirección de la empresa" required />
          <SpanPoliticasPrivacidad />
          <button type='submit'>Registrarse</button>
        </form>
      </div>
      <span className='App__Register__spanIniciarSesion'>¿Tienes una cuenta? <NavLink to='/'>Iniciar Sesíon</NavLink></span>
    </div>
  );
}

export default Register;
