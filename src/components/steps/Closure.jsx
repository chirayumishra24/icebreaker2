import { motion } from 'framer-motion';

export default function Closure({ prevStep }) {
  return (
    <motion.div 
      key="closure"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      className="glass-panel"
      style={{ padding: '2.5rem', maxWidth: '650px', width: '100%', textAlign: 'center' }}
    >
      <motion.div 
        initial={{ rotate: -10, scale: 0.5 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
        style={{ fontSize: '4rem', marginBottom: '0.75rem' }}
      >
        🎉
      </motion.div>
      <h2 className="title-text" style={{ marginBottom: '0.75rem' }}>Great Job Everyone!</h2>
      <p className="subtitle-text" style={{ marginBottom: '2rem', color: '#fff' }}>
        Thank you for participating and sharing!
      </p>

      <div className="glass-panel-light animate-float" style={{ padding: '2rem', marginBottom: '2rem', background: 'rgba(255,255,255,0.2)' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '0.75rem', color: 'var(--color-accent)' }}>Reflection Time 💭</h3>
        <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>"What new thing did you learn about your friends today?"</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
        <button className="btn-secondary" onClick={prevStep}>Back</button>
      </div>
    </motion.div>
  );
}
