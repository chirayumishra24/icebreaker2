import { motion } from 'framer-motion';

export default function Introduction({ nextStep, prevStep }) {
  return (
    <motion.div 
      key="intro"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="glass-panel"
      style={{ padding: '2.5rem', maxWidth: '650px', width: '100%', textAlign: 'center' }}
    >
      <div style={{ display: 'inline-block', padding: '0.4rem 1rem', background: 'var(--color-secondary)', color: '#fff', borderRadius: '99px', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px' }}>
        Step 2: Introduction
      </div>
      <h2 className="title-text" style={{ marginBottom: '0.75rem' }}>How to play</h2>
      <p className="subtitle-text" style={{ marginBottom: '2rem', color: '#fff' }}>
        We are going to play a fun game called "Two Likes and a Lie"!
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
        <div style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.5rem' }}>Format:</div>
        
        <div style={{ display: 'grid', gap: '0.6rem', width: '100%', maxWidth: '360px' }}>
          <motion.div className="glass-panel-light" style={{ padding: '0.75rem', fontSize: '1.05rem', fontWeight: '800', background: 'rgba(255, 255, 255, 0.3)' }} whileHover={{ scale: 1.05 }}>
            👤 1. Your Name
          </motion.div>
          <motion.div className="glass-panel-light" style={{ padding: '0.75rem', fontSize: '1.05rem', fontWeight: '800', background: 'var(--color-success)', color: 'white' }} whileHover={{ scale: 1.05 }}>
            💚 2. First thing you like
          </motion.div>
          <motion.div className="glass-panel-light" style={{ padding: '0.75rem', fontSize: '1.05rem', fontWeight: '800', background: 'var(--color-success)', color: 'white' }} whileHover={{ scale: 1.05 }}>
            💚 3. Second thing you like
          </motion.div>
          <motion.div className="glass-panel-light" style={{ padding: '0.75rem', fontSize: '1.05rem', fontWeight: '800', background: 'var(--color-error)', color: 'white' }} whileHover={{ scale: 1.05 }}>
            ❌ 4. One lie (something false)
          </motion.div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
        <button className="btn-secondary" onClick={prevStep}>Back</button>
        <button className="btn-primary" onClick={nextStep}>Watch Demo 👀</button>
      </div>
    </motion.div>
  );
}
