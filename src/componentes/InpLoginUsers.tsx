// InpLoginUsers.tsx
import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginUser } from './userServices'; // Importa la función de inicio de sesión

function InpLoginUsers() {
  const myRef: any = useRef();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const user = await loginUser(email, password);

      // Aquí puedes despachar una acción de Redux para almacenar el estado del usuario
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          uid: user.uid,
          email: user.email
          // Puedes agregar más información del usuario si es necesario
        }
      });

      // Limpiar el formulario
      setEmail('');
      setPassword('');
      myRef.current.reset();
    } catch (error: any) {
      alert(`Error iniciando sesión: ${error.message}`); // Muestra una alerta con el mensaje de error
    }
  };

  return (
    <form className='App__containerInpLogin__contInp__form' onSubmit={handleLogin} ref={myRef}>
      <input type="email" onChange={(e) => setEmail(e.target.value)}
        placeholder='Teléfono, Usuario o Correo electrónico' required />
      <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder='Contraseña' required />
      <button type="submit">Iniciar sesión</button>
    </form>
  );
}

export default InpLoginUsers;
