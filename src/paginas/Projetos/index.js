import React from 'react';
import styles from './Projetos.module.css';
import Projeto1 from '../../assets/Projeto1.png';
import Projeto2 from '../../assets/Projeto2.png';
import Projeto3 from '../../assets/Projeto3.png';

function Projetos() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Meus Projetos</h1>
      <p className={styles.description}>Aqui estão alguns dos projetos que desenvolvi ao longo da minha jornada.</p>
      <div className={styles.projectsGrid}>

    <div className={styles.projectCard}>
    <h1>Projeto 1</h1>
    <img src={Projeto1} alt="Projeto 1" />
    </div>

    <div className={styles.projectCard}>
    <h1>Projeto 2</h1>
    <img src={Projeto2} alt="Projeto 2" />
    </div>

    <div className={styles.projectCard}>
    <h1>Projeto 3</h1>
    <img src={Projeto3} alt="Projeto 3" />
    </div>

    </div>
    </div>

  );
}


export default Projetos;