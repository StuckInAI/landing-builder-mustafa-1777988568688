import {
  Layers,
  Zap,
  Shield,
  BarChart2,
  Users,
  GitBranch,
} from 'lucide-react';
import styles from './Features.module.css';

type FeatureItem = {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
};

const features: FeatureItem[] = [
  {
    icon: <Layers size={24} />,
    title: 'Unified workspace',
    description: 'Tasks, docs, wikis, and roadmaps all in one place. No more tab switching or context loss.',
    color: 'rgba(124, 111, 239, 0.12)',
  },
  {
    icon: <Zap size={24} />,
    title: 'Lightning fast',
    description: 'Built for speed. Sub-100ms latency, instant search, and offline-first architecture.',
    color: 'rgba(246, 173, 85, 0.12)',
  },
  {
    icon: <Users size={24} />,
    title: 'Real-time collaboration',
    description: 'See your teammates cursors, edits, and presence in real time. Built for async-first teams.',
    color: 'rgba(79, 209, 197, 0.12)',
  },
  {
    icon: <Shield size={24} />,
    title: 'Enterprise security',
    description: 'SOC 2 Type II, SSO, SCIM provisioning, audit logs, and end-to-end encryption.',
    color: 'rgba(232, 108, 172, 0.12)',
  },
  {
    icon: <BarChart2 size={24} />,
    title: 'Powerful analytics',
    description: 'Track velocity, cycle time, and burndown charts. Make data-driven decisions effortlessly.',
    color: 'rgba(124, 111, 239, 0.12)',
  },
  {
    icon: <GitBranch size={24} />,
    title: 'Developer integrations',
    description: 'GitHub, GitLab, Jira, Slack, and 200+ integrations. Works with your existing stack.',
    color: 'rgba(246, 173, 85, 0.12)',
  },
];

const iconColors = [
  'var(--color-primary)',
  'var(--color-accent-warm)',
  'var(--color-accent)',
  'var(--color-secondary)',
  'var(--color-primary)',
  'var(--color-accent-warm)',
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Features</span>
          <h2 className={styles.title}>Everything your team needs</h2>
          <p className={styles.subtitle}>
            A platform built for modern teams — from startups to Fortune 500 companies.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature, i) => (
            <div key={feature.title} className={styles.card}>
              <div
                className={styles.iconWrap}
                style={{ background: feature.color, color: iconColors[i] }}
              >
                {feature.icon}
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
