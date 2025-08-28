import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="Minha foto" />
        <h1>Enzo Silva</h1>
        <h2>Desenvolvedor Front-end & Estudante de Tecnologia</h2>
        <p>
          Olá! Eu sou o Enzo Silva, apaixonado por tecnologia, inovação e desenvolvimento web.<br/>
          Meu objetivo é criar experiências digitais incríveis e aprender sempre mais.<br/>
          Aqui você encontra meus projetos, habilidades, trajetória e um pouco sobre quem sou.
        </p>
        <div style={{marginTop: '2rem'}}>
          <a className="App-link" href="#sobre">Sobre Mim</a> |{' '}
          <a className="App-link" href="#projetos">Meus Projetos</a> |{' '}
          <a className="App-link" href="#contato">Contato</a>
        </div>
      </header>
    </div>
  );
}

export default App;
