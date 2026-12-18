import styles from './Hero.module.css';

export default function Hero({ data }) {
  const { copy, brideName, groomName, heroImage, heroImageAlt, navigation } = data;

  return (
    <header className={styles.hero} style={{ '--hero-image': `url("${heroImage}")` }}>
      <img className={styles.preloadImage} src={heroImage} alt={heroImageAlt} fetchPriority="high" />
      <div className={styles.shade} aria-hidden="true" />
      <nav className={styles.nav} aria-label="Main navigation">
        <a className={styles.brand} href="#top" aria-label={`${copy.brand} home`}>
          {copy.brand}<span>.</span>
        </a>
        <div className={styles.navLinks}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </div>
        <a className={styles.navRsvp} href="#rsvp">
          {copy.rsvpNavCta}
        </a>
      </nav>

      <div id="top" className={styles.heroContent}>
        <p className={styles.eyebrow}>{copy.invitation}</p>
        <h1>{brideName}<span className={styles.ampersand}> & </span>{groomName}</h1>
        <p className={`${styles.eyebrow} ${styles.inviteLine}`}>{copy.heroDateLabel}</p>
        <a className={styles.scrollLink} href="#countdown" aria-label={copy.heroCta}>
          <span>{copy.heroCta}</span>
        </a>
      </div>
    </header>
  );
}