import React, {useState} from 'react';
import './App.css';
import NovoConteudo from './NovoConteudo.js';
import NovoConteudo2 from './NovoConteudo2.js';

function App() {

  const [str,setStr] = useState('Oi mundo');

  function handleClick(){
    setStr('Ola mundo que foi carregado')
  }

  return (
    <div className="App">
      <h1>{str}</h1>
      <NovoConteudo></NovoConteudo>
      <NovoConteudo valor = "texto adicional">
      </NovoConteudo>
      <NovoConteudo2></NovoConteudo2>
      <button onClick={()=>handleClick()}>
        Clique para mudar
      </button>
    </div>
  );
}

export default App;
