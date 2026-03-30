import { motion } from 'framer-motion';

export default function Welcome({ nextStep }) {
  return (
    <motion.div 
      key="welcome"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      className="glass-panel" 
      style={{ padding: '2.5rem', maxWidth: '650px', width: '100%', textAlign: 'center' }}
    >
      <div style={{ display: 'inline-block', padding: '0.4rem 1rem', background: 'rgba(255,255,255,0.2)', borderRadius: '99px', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px' }}>
        Ice Breaking Activity
      </div>
      <h1 className="title-text text-gradient" style={{ marginBottom: '1rem' }}>Two Likes and a Lie</h1>
      <p className="subtitle-text" style={{ marginBottom: '2rem', color: '#fff' }}>
        Build confidence, self-expression, and feel comfortable in the classroom!
      </p>
      
      <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {['Communication', 'Listening', 'Critical Thinking', 'Social Interaction'].map(skill => (
          <span key={skill} className="glass-panel-light animate-float" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', fontWeight: '600' }}>
            ✨ {skill}
          </span>
        ))}
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
        👇 Click on the next island to continue, or use the button below!
      </p>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={nextStep}>
          Let's Play! 🚀
        </button>
      </div>
    </motion.div>
  );
}
