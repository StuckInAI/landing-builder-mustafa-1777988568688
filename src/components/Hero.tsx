import { ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>Now in public beta — Join 10,000+ teams</span>
        </div>

        <h1 className={styles.headline}>
          The future of
          <span className={styles.gradientText}> team productivity</span>
          <br />starts here.
        </h1>

        <p className={styles.subheadline}>
          Luminary brings together tasks, docs, and real-time collaboration
          in one beautiful workspace. Move fast. Stay aligned. Ship more.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Start for free
            <ArrowRight size={18} />
          </a>
          <button className={styles.secondaryBtn}>
            <span className={styles.playIcon}>
              <Play size={14} fill="currentColor" />
            </span>
            Watch demo
          </button>
        </div>

        <div className={styles.trustLine}>
          <span>Trusted by engineers at</span>
          <div className={styles.logos}>
            {['Stripe', 'Linear', 'Vercel', 'Figma', 'Notion'].map((co) => (
              <span key={co} className={styles.companyName}>{co}</span>
            ))}
          </div>
        </div>

        <div className={styles.heroCard}>
          <div className={styles.heroCardHeader}>
            <div className={styles.trafficLights}>
              <span className={styles.dot} style={{ background: '#ff5f57' }} />
              <span className={styles.dot} style={{ background: '#febc2e' }} />
              <span className={styles.dot} style={{ background: '#28c840' }} />
            </div>
            <span className={styles.cardTitle}>Luminary Workspace</span>
          </div>
          <div className={styles.heroCardBody}>
            <div className={styles.sidebar}>
              {['Dashboard', 'Projects', 'Team', 'Docs', 'Analytics'].map((item, i) => (
                <div key={item} className={`${styles.sidebarItem} ${i === 1 ? styles.sidebarItemActive : ''}`}>
                  <div className={styles.sidebarIcon} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className={styles.mainContent}>
              <div className={styles.contentHeader}>
                <div className={styles.contentTitle} />
                <div className={styles.contentActions}>
                  <div className={styles.tag} style={{ background: 'rgba(124,111,239,0.15)', color: 'var(--color-primary-light)' }}>In Progress</div>
                  <div className={styles.tag} style={{ background: 'rgba(78,209,197,0.15)', color: 'var(--color-accent)' }}>On Track</div>
                </div>
              </div>
              <div className={styles.taskList}>
                {[85, 60, 100, 45, 72].map((w, i) => (
                  <div key={i} className={styles.taskItem}>
                    <div className={`${styles.taskCheck} ${i === 2 ? styles.taskCheckDone : ''}`} />
                    <div className={styles.taskBar} style={{ width: `${w}%` }} />
                  </div>
                ))}
              </div>
              <div className={styles.progressSection}>
                <div className={styles.progressLabel}>
                  <span className={styles.progressText}>Sprint Progress</span>
                  <span className={styles.progressValue}>68%</span>
                </div>
                <div className={styles.progressTrack}>
                  <div className={styles.progressFill} style={{ width: '68%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
