import styles from '@/styles/Cube.module.css';
import Cube from './Cube';
import { cubes } from '@/data/cubes';

const CubeList = () => {
  return (
    <div className={styles.container}>
      <div className={styles.cubeList}>
        <a href='/'> {/* Ссылка на home page */}
          <Cube
            content={cubes[0].content}
            sizeClass={cubes[0].sizeClass}
            isRight={cubes[0].isRight}
            ariaLabel={cubes[0].ariaLabel}
          />
        </a>

        <a href='https://t.me/Mz0lf'>
          <Cube
            content={cubes[1].content}
            sizeClass={cubes[1].sizeClass}
            isRight={cubes[1].isRight}
            ariaLabel={cubes[1].ariaLabel}
          />
        </a>
        
        <div className={styles.flexWrapper}>
          <a href='https://github.com/vivo605'>
            <Cube
              content={cubes[2].content}
              sizeClass={cubes[2].sizeClass}
              isRight={cubes[2].isRight}
              ariaLabel={cubes[2].ariaLabel}
            />
          </a>
          
          <a href='https://steamcommunity.com/id/Windprton/'>
            <Cube
              content={cubes[3].content}
              sizeClass={cubes[3].sizeClass}
              isRight={cubes[3].isRight}
              ariaLabel={cubes[3].ariaLabel}
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default CubeList;