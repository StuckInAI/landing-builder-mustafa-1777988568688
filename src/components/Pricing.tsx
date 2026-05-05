import { Check } from 'lucide-react';
import styles from './Pricing.module.css';
import type { PricingPlan } from '@/types';

const plans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    period: 'forever',
    description: 'Perfect for small teams and individual contributors getting started.',
    features: [
      'Up to 5 team members',
      '10 active projects',
      '1 GB storage',
      'Basic integrations',
      'Community support',
    ],
    highlighted: false,
    cta: 'Get started free',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 18,
    period: 'per user / month',
    description: 'For growing teams that need advanced features and more control.',
    features: [
      'Unlimited team members',
      'Unlimited projects',
      '100 GB storage',
      'All integrations',
      'Advanced analytics',
      'Priority support',
      'Custom workflows',
    ],
    highlighted: true,
    cta: 'Start 14-day trial',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 45,
    period: 'per user / month',
    description: 'For organizations that need enterprise-grade security and compliance.',
    features: [
      'Everything in Pro',
      'SSO & SCIM provisioning',
      'Unlimited storage',
      'Dedicated support',
      'Custom SLA',
      'On-prem deployment',
      'Audit logs',
    ],
    highlighted: false,
    cta: 'Contact sales',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.title}>Simple, transparent pricing</h2>
          <p className={styles.subtitle}>
            No hidden fees. No surprise bills. Start free and scale when you're ready.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`${styles.card} ${plan.highlighted ? styles.highlighted : ''}`}
            >
              {plan.highlighted && (
                <div className={styles.popularBadge}>Most Popular</div>
              )}
              <div className={styles.planHeader}>
                <span className={styles.planName}>{plan.name}</span>
                <div className={styles.priceRow}>
                  <span className={styles.currency}>$</span>
                  <span className={styles.price}>{plan.price}</span>
                </div>
                <span className={styles.period}>{plan.period}</span>
                <p className={styles.planDesc}>{plan.description}</p>
              </div>

              <ul className={styles.featureList}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.featureItem}>
                    <Check size={16} className={styles.checkIcon} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`${styles.planBtn} ${plan.highlighted ? styles.planBtnHighlighted : ''}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className={styles.footnote}>
          All plans include a 30-day money-back guarantee. No credit card required for the free plan.
        </p>
      </div>
    </section>
  );
}
