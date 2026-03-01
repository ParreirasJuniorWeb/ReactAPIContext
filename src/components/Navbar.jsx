import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
        <h2>Barra de Navegação:</h2>
        <navbar>
          <Link to="/">Home</Link>
          <Link to="contact">Contact</Link>
        </navbar>
    </div>
  )
}

export default Navbar;