import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        {/* Placeholder for the logo */}
        <div style={{ fontWeight: 700, fontSize: '20px', letterSpacing: '-0.02em', color: 'var(--primary)' }}>
          BrandLogo
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        
        <h1 className={`${styles.heroTitle} headline-lg animate-fade-in`}>
          High-End Video Production.
          <br />
          Now in Beta.
        </h1>
        
        <p className={`${styles.heroSubtitle} body-lg animate-fade-in`} style={{ animationDelay: '0.1s' }}>
          We are launching our premium video production services. Join the waitlist to get early access and tell us about your project needs.
        </p>

        <div className={`${styles.formContainer} animate-fade-in`} style={{ animationDelay: '0.2s' }}>
          {/* Note: User needs to create a form on Formspree.io and replace YOUR_FORMSPREE_ID */}
          <form action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST">
            
            <div className={styles.formGroup}>
              <label htmlFor="name" className={`${styles.label} label-sm`}>Full Name</label>
              <input type="text" id="name" name="name" className={styles.input} required placeholder="Jane Doe" />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className={`${styles.label} label-sm`}>Email Address</label>
              <input type="email" id="email" name="email" className={styles.input} required placeholder="jane@example.com" />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="profession" className={`${styles.label} label-sm`}>Profession / Field</label>
              <input type="text" id="profession" name="profession" className={styles.input} required placeholder="e.g. Marketing Director, Startup Founder" />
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
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="budget" className={`${styles.label} label-sm`}>Estimated Budget</label>
              <select id="budget" name="budget" className={styles.select} required defaultValue="">
                <option value="" disabled>Select your budget</option>
                <option value="100-500">$100 - $500</option>
                <option value="500-1000">$500 - $1,000</option>
                <option value="1000-3000">$1,000 - $3,000</option>
                <option value="3000-5000">$3,000 - $5,000</option>
                <option value="5000+">$5,000+</option>
              </select>
            </div>

            <button type="submit" className={styles.button}>
              Join the Waitlist
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
