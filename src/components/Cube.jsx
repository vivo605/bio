import PropTypes from 'prop-types';
import styles from '@/styles/Cube.module.css';

const Cube = ({ content, sizeClass, isRight, ariaLabel }) => {
  return (
    <div
      className={`${styles.cube} ${styles[sizeClass]}`}
      role="region"
      aria-label={ariaLabel}
    >
      <span className={styles.content}>{content}</span>
      {isRight && (
        <span className={styles.rightText}></span>
      )}
    </div>
  );
};

Cube.propTypes = {
  content: PropTypes.string.isRequired,
  sizeClass: PropTypes.string.isRequired,
  isRight: PropTypes.bool.isRequired,
  ariaLabel: PropTypes.string.isRequired,
};

export default Cube;