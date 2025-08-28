import styles from './NaoEncontrada.module.css';
import erro404 from '../../assets/erro_404.png';
import BotaoPrincipal from 'componentes/BotaoPrincipal';
import { useNavigate } from 'react-router-dom';
 
function NaoEncontrada() {
    const navegar = useNavigate();
    return (
        <>
        <div className={styles.conteudoContainer}>
            <span className={styles.texto404}>404</span>
 
            <h1 className={styles.titulo}>Ops! Página não encontrada.</h1>
            <p className={styles.texto}>A página que você está procurando não existe ou foi removida.</p>
            <p>Aguarde uns instantes e recarregue a página, ou volte para o início</p>
 
            <div className={styles.botaoContainer}
                onClick={() => navegar(-1)}>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <BotaoPrincipal tamanho="lg" onClick={() => navegar(-1)}>Voltar</BotaoPrincipal>
              <img className={styles.imagemCachorro} src={erro404} alt="Cachorro de óculos escuros" />
            </div>
            </div>  
        </div>
        </>
    )
}
export default NaoEncontrada;