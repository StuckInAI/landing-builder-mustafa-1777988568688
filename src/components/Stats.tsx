import styles from './Stats.module.css';
import type { Stat } from '@/types';

const stats: Stat[] = [
  { value: '10K+', label: 'Teams worldwide' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '3×', label: 'Faster shipping' },
  { value: '4.9★', label: 'Average rating' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.statItem}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
