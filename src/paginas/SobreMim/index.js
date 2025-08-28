import styles from './SobreMim.module.css';
import PostModelo from 'componentes/PostModelo';
import fotoCapa from 'assets/sobre_mim_capa.png';
import fotoSobremim from 'assets/Image.jpg';


function SobreMim() {
    return (
        <PostModelo
            fotoCapa={fotoCapa}
            titulo="Sobre Mim"
        >
            <h3 className={styles.subtitulo}>Olá, eu sou o Enzo Silva!</h3>
            <img src={fotoSobremim} alt="Foto do Enzo Silva" className={styles.fotoSobreMim} />
            <p className={styles.paragrafo}>
                Enzo Silva… o nome que o mundo sussurra com medo — 
                Eu não rio por último. Eu rio primeiro… e o resto do tempo é só você tentando entender o motivo.
                Sou o mestre das sombras... Enzo Silva. O erro que o destino cometeu de propósito.
                Onde outros falham pela arrogância, eu falho pela pura diversão.
                E quando você achar que está seguro… vai me encontrar lá, rindo no escuro.
                Eu sou Enzo Silva… e o caos é o meu hobby. Eu não destruo vidas… só reorganizo pra ficarem piores.
                Meu passatempo é esperar você tomar a decisão errada… e aplaudir. Enzo Silva. Seu azar com CPF e RG.
                Eu não sou o vilão da sua história… só estou aqui pra garantir que ela não tenha final feliz.
            </p>
            <p className={styles.paragrafo}>
                Quando não estou arquitetando planos mirabolantes para dominar o mundo (ou pelo menos a próxima reunião de equipe),
                estou mergulhado em linhas de código, tentando fazer a tecnologia dançar conforme a minha música.
                Sou aquele que encontra bugs onde ninguém mais vê e transforma café em soluções criativas.
            </p>
            <p className={styles.paragrafo}>
                Além disso, sou um estudante de programação apaixonado por tecnologia e inovação.
                Estou sempre em busca de aprender novas habilidades e aprimorar meus conhecimentos.
                Meu objetivo é me tornar um desenvolvedor full-stack e contribuir para projetos que façam a diferença.
            </p>
            <p className={styles.paragrafo}>
                Fora do mundo da programação, sou um entusiasta de ficção científica e um explorador de cafeterias locais.
                Acredito que cada linha de código escrita é um passo para criar algo incrível, e cada café tomado é um combustível para a criatividade.
            </p>
        </PostModelo>
    )
}

export default SobreMim;