import styles from './Banner.module.css';
import circuloColorido from 'assets/circulo_colorido.png';
import minhaFoto from 'assets/Image.jpg';
 
function Banner() {
    return (
        <div className={styles.banner}>
            <div className={styles.apresentacao}>
                <h1 className={styles.titulo}>
                    Olá, sou o enzinho rsrsr!
                </h1>
 
                <p className={styles.paragrafo}>
                    Boas vindas ao meu lugarzinho especial!
                    Eu sou Enzinho Silvinha, Vamos Brincar? rsrsrsrs
                </p>
            </div>
           
            <div className={styles.imagens}>
                <img
                className={styles.circuloColorido}
                src={circuloColorido}
                aria-hidden={true}>
                </img>
                <img
                className={styles.minhaFoto}
                src={minhaFoto}
                alt="Foto de Enzo Silva dando">
                </img>
            </div>
        </div>
    )
}
export default Banner;
 
 