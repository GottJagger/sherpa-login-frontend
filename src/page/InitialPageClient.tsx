import React from 'react';
import "../css/initialPageClient.css"
import Nav from '../componentes/Nav';
import NavingBar from '../componentes/NavingBar';
import ContLoader from '../componentes/ContLoader';

function InitialPageClient() {
  return (
    <div className='App__initialPageClient'>
      <Nav />
      <NavingBar />
      <ContLoader />
    </div>
  );
}

export default InitialPageClient;