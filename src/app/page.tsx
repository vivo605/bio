import Head from 'next/head';
import CubeList from '../components/CubeList';
import styles from '../styles/Cube.module.css';

// Главная страница приложения
export default function Home() {
  return (
    <div
      className={styles.container}
      style={{
        backgroundImage:
          "url('https://images.steamusercontent.com/ugc/12149048316228795340/126DE0E10E0EA4A3D5BE10F8EF84E4B61462E1EF/?imw=1920&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false')",
      }}
    >
      <Head>
        <title>Минималистичный Сайт</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
      </Head>
      <CubeList />
    </div>
  );
}