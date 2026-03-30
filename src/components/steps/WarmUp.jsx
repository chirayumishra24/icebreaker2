import { motion } from 'framer-motion';

export default function WarmUp({ nextStep, prevStep }) {
  return (
    <motion.div 
      key="warmup"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="glass-panel"
      style={{ padding: '2.5rem', maxWidth: '650px', width: '100%', textAlign: 'center' }}
    >
      <div style={{ display: 'inline-block', padding: '0.4rem 1rem', background: 'var(--color-accent)', color: '#000', borderRadius: '99px', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px' }}>
        Step 1: Warm-Up
      </div>
      <h2 className="title-text" style={{ marginBottom: '2rem' }}>Let's warm up!</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
        <motion.div 
          className="glass-panel-light animate-float" 
          style={{ padding: '1.25rem', fontSize: '1.4rem', fontWeight: '800' }}
          whileHover={{ scale: 1.05 }}
        >
          Who likes chocolate? 🍫
        </motion.div>
        <motion.div 
          className="glass-panel-light animate-float" 
          style={{ padding: '1.25rem', fontSize: '1.4rem', fontWeight: '800', animationDelay: '1s' }}
          whileHover={{ scale: 1.05 }}
        >
          Who likes games? 🎮
        </motion.div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
        <button className="btn-secondary" onClick={prevStep}>Back</button>
        <button className="btn-primary" onClick={nextStep}>Next: The Game</button>
      </div>
    </motion.div>
  );
}
