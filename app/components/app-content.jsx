import { useTranslation } from '~/hooks';
import { VisuallyHidden } from '~/components/visually-hidden';
import { Navbar } from '~/layouts/navbar';
import { Progress } from '~/components/progress';
import { Outlet, useNavigation } from '@remix-run/react';
import styles from './app-content.module.css';

export const AppContent = () => {
  const { state } = useNavigation();
  const { t } = useTranslation();

  return (
    <>
      <Progress />
      <VisuallyHidden showOnFocus as="a" className={styles.skip} href="#main-content">
        {t('common.skipToContent')}
      </VisuallyHidden>
      <Navbar />
      <main
        id="main-content"
        className={styles.container}
        tabIndex={-1}
        data-loading={state === 'loading'}
      >
        <Outlet />
      </main>
    </>
  );
};
