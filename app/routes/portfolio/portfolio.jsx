import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { Fragment, useState } from 'react';
import { baseMeta } from '~/utils/meta';
import { portfolioCategories } from './portfolio-data';
import { useTranslation } from '~/hooks';
import styles from './portfolio.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Portfolio - Salayan',
    description: 'Browse our portfolio of graphic design, branding, and creative work. From packaging to logos, business cards to billboards.',
  });
};

export const Portfolio = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const handleBack = () => {
    setSelectedCategory(null);
  };

  const openLightbox = (image) => {
    setLightboxImage(image);
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    // Restore body scroll
    document.body.style.overflow = 'unset';
  };

  return (
    <div className={styles.portfolio}>
      <Section className={styles.hero}>
        <Transition in timeout={1000}>
          {({ visible, status }) => (
            <Fragment>
              <header className={styles.header}>
                <Heading
                  className={styles.title}
                  data-status={status}
                  level={2}
                  as="h1"
                >
                  <DecoderText text={t('portfolio.title')} start={visible} delay={300} />
                </Heading>
                <Text
                  className={styles.description}
                  data-status={status}
                  size="l"
                  as="p"
                >
                  {t('portfolio.description')}
                </Text>
              </header>
              <Divider
                className={styles.divider}
                data-status={status}
              />
            </Fragment>
          )}
        </Transition>
      </Section>

      {!selectedCategory ? (
        <Section className={styles.categories}>
          <div className={styles.categoryGrid}>
            {portfolioCategories.map((category, index) => (
              <Transition
                key={category.id}
                in
                timeout={1000 + index * 100}
              >
                {({ visible, status }) => (
                  <button
                    className={styles.categoryCard}
                    data-status={status}
                    onClick={() => handleCategoryClick(category)}
                    aria-label={`View ${category.name} portfolio`}
                  >
                    <div className={styles.categoryImageWrapper}>
                      <img
                        src={category.coverImage}
                        alt={category.name}
                        className={styles.categoryImage}
                        loading="lazy"
                      />
                      <div className={styles.categoryOverlay}>
                        <Text className={styles.categoryCount} size="s">
                          {category.images.length} {t('portfolio.items')}
                        </Text>
                      </div>
                    </div>
                    <Heading level={4} className={styles.categoryName}>
                      {category.name}
                    </Heading>
                  </button>
                )}
              </Transition>
            ))}
          </div>
        </Section>
      ) : (
        <Section className={styles.gallery}>
          <Transition in timeout={800}>
            {({ visible, status }) => (
              <Fragment>
                <div className={styles.galleryHeader} data-status={status}>
                  <Button
                    secondary
                    className={styles.backButton}
                    onClick={handleBack}
                    icon="arrow-left"
                  >
                    {t('portfolio.backToCategories')}
                  </Button>
                  <Heading level={2} className={styles.galleryTitle}>
                    {selectedCategory.name}
                  </Heading>
                </div>
                <div className={styles.imageGrid} data-category={selectedCategory.id}>
                  {selectedCategory.images.map((image, index) => (
                    <Transition
                      key={index}
                      in
                      timeout={1000 + index * 50}
                    >
                      {({ visible: imageVisible, status: imageStatus }) => (
                        <button
                          className={styles.imageCard}
                          data-status={imageStatus}
                          onClick={() => openLightbox(image)}
                          aria-label={`View ${image.title}`}
                        >
                          <img
                            src={image.url}
                            alt={image.title}
                            className={styles.galleryImage}
                            loading="lazy"
                          />
                          {image.title && (
                            <div className={styles.imageTitle}>
                              <Text size="s">{image.title}</Text>
                            </div>
                          )}
                        </button>
                      )}
                    </Transition>
                  ))}
                </div>
              </Fragment>
            )}
          </Transition>
        </Section>
      )}

      {lightboxImage && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <button
            className={styles.lightboxClose}
            onClick={closeLightbox}
            aria-label={t('portfolio.closeLightbox')}
          >
            ✕
          </button>
          <img
            src={lightboxImage.url}
            alt={lightboxImage.title}
            className={styles.lightboxImage}
            onClick={(e) => e.stopPropagation()}
          />
          {lightboxImage.title && (
            <div className={styles.lightboxTitle}>
              <Text size="l">{lightboxImage.title}</Text>
            </div>
          )}
        </div>
      )}

      <Footer />
    </div>
  );
};

