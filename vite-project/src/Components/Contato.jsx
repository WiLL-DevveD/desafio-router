import React from 'react';
import styles from './Contato.module.css';
import foto from '../assets/contato.jpg';
import Head from './Head';
const Contato = () => {
  return (
    <section className={styles.Contato + ' animeLeft'}>
        <Head title="Contato" description="Entre em contato conosco" />
      <img src={foto} alt="Foto de contato" />
      <div className='contato'>
        <h1>Entre em contato.</h1>
        <ul className={styles.dados}>
          <li>andre@origamid.com</li>
          <li>99999-9999</li>
          <li>Rua Ali Perto, 999</li>
        </ul>
      </div>
    </section>
  );
};

export default Contato;
