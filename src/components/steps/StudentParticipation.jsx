import { motion } from 'framer-motion';

export default function StudentParticipation({ nextStep, prevStep }) {
  return (
    <motion.div 
      key="student"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="glass-panel"
      style={{ padding: '2.5rem', maxWidth: '650px', width: '100%', textAlign: 'center' }}
    >
      <div style={{ display: 'inline-block', padding: '0.4rem 1rem', background: '#8b5cf6', color: '#fff', borderRadius: '99px', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px' }}>
        Step 4: Your Turn!
      </div>
      <h2 className="title-text text-gradient" style={{ marginBottom: '1.5rem' }}>Who wants to go next?</h2>
      
      <div className="glass-panel-light" style={{ padding: '2rem', marginBottom: '2rem', textAlign: 'left' }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🎯 Steps:</h3>
        <ul style={{ listStyle: 'none', padding: 0, fontSize: '1rem', lineHeight: '2', fontWeight: 600 }}>
          <li><span style={{ marginRight: '10px' }}>1️⃣</span> Step up and share your 4 lines.</li>
          <li><span style={{ marginRight: '10px' }}>2️⃣</span> Everyone else, listen carefully!</li>
          <li><span style={{ marginRight: '10px' }}>3️⃣</span> Class will guess the lie together.</li>
          <li><span style={{ marginRight: '10px' }}>4️⃣</span> Reveal the answer to your friends!</li>
        </ul>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
        <button className="btn-secondary" onClick={prevStep}>Back</button>
        <button className="btn-primary" onClick={nextStep}>Finish Activity 👏</button>
      </div>
    </motion.div>
  );
}
