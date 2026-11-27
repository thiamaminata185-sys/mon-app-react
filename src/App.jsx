import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Salutation from "./Salutation";

function App() {
  return (
    <div>
      <h1>Bonjour React !</h1>
      <Salutation />
      <Salutation />
    </div>
  );

}

export default App;
