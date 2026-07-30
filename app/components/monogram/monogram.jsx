import { forwardRef } from 'react';
import { classes } from '~/utils/style';
import styles from './monogram.module.css';

export const Monogram = forwardRef(({ highlight, className, ...props }, ref) => {
  return (
    <div className={classes(styles.monogramContainer, className)}>
      <img
        src="/favicon.svg"
        alt="Salayan Logo"
        className={styles.monogram}
        width="48"
        height="48"
        ref={ref}
        {...props}
      />
      {highlight && (
        <div className={styles.highlight} />
      )}
    </div>
  );
});
