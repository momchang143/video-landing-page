"use client";

import styles from './page.module.css';
import Image from 'next/image';
import { useForm, ValidationError } from '@formspree/react';

export default function Home() {
  const [state, handleSubmit] = useForm("mpqbkprj");

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <Image 
          src="/Way Marketing_Logo.jpg" 
          alt="Way Marketing Logo" 
          width={180} 
          height={60} 
          className={styles.logo}
          style={{ objectFit: 'contain' }}
        />
      </header>

      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        
        <h1 className={`${styles.heroTitle} headline-lg animate-fade-in`}>
          Performance Creative <span className={styles.highlight}>System.</span>
        </h1>
        
        <h2 className={`${styles.heroSubtitle} headline-md animate-fade-in`} style={{ animationDelay: '0.1s' }}>
          From High-Converting Ads to Cinematic Brand Films. Now in Beta.
        </h2>

        <p className={`${styles.heroDescription} body-lg animate-fade-in`} style={{ animationDelay: '0.15s' }}>
          We don&apos;t just make pretty videos. We build data-driven video creatives that stop the scroll and drive results. Join the waitlist for early access.
        </p>

        <div className={`${styles.formContainer} animate-fade-in`} style={{ animationDelay: '0.2s' }}>
          {state.succeeded ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <h2 className="headline-md" style={{ color: 'var(--secondary)', marginBottom: '16px' }}>Thank you!</h2>
              <p className="body-lg" style={{ color: 'var(--on-surface-variant)' }}>
                Your information has been received. We will be in touch soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              
              <div className={styles.formGroup}>
                <label htmlFor="name" className={`${styles.label} label-sm`}>Full Name</label>
                <input type="text" id="name" name="name" className={styles.input} required placeholder="Jane Doe" />
                <ValidationError prefix="Name" field="name" errors={state.errors} />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={`${styles.label} label-sm`}>Email Address</label>
                <input type="email" id="email" name="email" className={styles.input} required placeholder="jane@example.com" />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="profession" className={`${styles.label} label-sm`}>Profession / Field</label>
                <input type="text" id="profession" name="profession" className={styles.input} required placeholder="e.g. Marketing Director, Startup Founder" />
                <ValidationError prefix="Profession" field="profession" errors={state.errors} />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="service" className={`${styles.label} label-sm`}>Specific Service Needed</label>
                <select id="service" name="service" className={styles.select} required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option value="Commercial">Commercial / Ad</option>
                  <option value="YouTube Editing">YouTube Editing</option>
                  <option value="Promo Video">Promo Video</option>
                  <option value="Corporate Documentary">Corporate Documentary</option>
                  <option value="Other">Other</option>
                </select>
                <ValidationError prefix="Service" field="service" errors={state.errors} />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="budget" className={`${styles.label} label-sm`}>Estimated Budget (USD)</label>
                <select id="budget" name="budget" className={styles.select} required defaultValue="">
                  <option value="" disabled>Select your budget</option>
                  <option value="100-500">$100 - $500</option>
                  <option value="500-1000">$500 - $1,000</option>
                  <option value="1000-3000">$1,000 - $3,000</option>
                  <option value="3000-5000">$3,000 - $5,000</option>
                  <option value="5000+">$5,000+</option>
                </select>
                <ValidationError prefix="Budget" field="budget" errors={state.errors} />
              </div>

              <button type="submit" className={styles.button} disabled={state.submitting}>
                {state.submitting ? 'Submitting...' : 'Join the Waitlist'}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
