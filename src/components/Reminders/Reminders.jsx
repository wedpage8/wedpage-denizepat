import styles from './Reminders.module.css';

export default function Reminders({ data }) {
  const { reminders, copy } = data;

  return (
    <section className={styles.section} id="reminders" aria-labelledby="reminders-heading">
      <div className={styles.content}>
        <header className={styles.heading}>
          <p className="eyebrow">For our guests</p>
          <h2 id="reminders-heading">{copy.remindersHeading}</h2>
        </header>
        <div className={styles.list}>
          {reminders.map((reminder, index) => (
            <article className={styles.reminder} key={reminder.title}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{reminder.title}</h3>
              <p>{reminder.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}