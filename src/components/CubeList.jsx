import styles from '@/styles/Cube.module.css';
import Cube from './Cube';
import { cubes } from '@/data/cubes';

const CubeList = () => {
  return (
    <div className={styles.container}>
      <div className={styles.cubeList}>
        {/* Одиночный куб */}
        <Cube
          content={cubes[0].content}
          sizeClass={cubes[0].sizeClass}
          isRight={cubes[0].isRight}
          ariaLabel={cubes[0].ariaLabel}
        />
        
        {/* Два куба в flex-обертке */}
        <div className={styles.flexWrapper}>
          <div className={styles.wrapperLabel}>Я в div с display: flex</div>
          <Cube
            content={cubes[1].content}
            sizeClass={cubes[1].sizeClass}
            isRight={cubes[1].isRight}
            ariaLabel={cubes[1].ariaLabel}
          />
          <Cube
            content={cubes[2].content}
            sizeClass={cubes[2].sizeClass}
            isRight={cubes[2].isRight}
            ariaLabel={cubes[2].ariaLabel}
          />
        </div>
      </div>
    </div>
  );
};

export default CubeList;