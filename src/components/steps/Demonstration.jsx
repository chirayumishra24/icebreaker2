import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Demonstration({ nextStep, prevStep }) {
  const [revealed, setRevealed] = useState(false);
  const [selectedGuess, setSelectedGuess] = useState(null);

  const lines = [
    { id: 1, text: "I like dancing. 💃", isLie: false },
    { id: 2, text: "I like ice cream. 🍦", isLie: false },
    { id: 3, text: "I love doing homework. 📚", isLie: true },
  ];

  const handleGuess = (line) => {
    if (revealed) return;
    setSelectedGuess(line.id);
    setRevealed(true);
  };

  return (
    <motion.div 
      key="demo"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="glass-panel"
      style={{ padding: '2rem', maxWidth: '700px', width: '100%', textAlign: 'center', maxHeight: '88vh', overflowY: 'auto' }}
    >
      <div style={{ display: 'inline-block', padding: '0.4rem 1rem', background: '#ec4899', color: '#fff', borderRadius: '99px', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px' }}>
        Step 3: Demonstration
      </div>
      <h2 className="title-text" style={{ marginBottom: '0.75rem' }}>Mentor's Turn!</h2>

      {/* YouTube Video Embed */}
      <div style={{ marginBottom: '1.5rem', borderRadius: '12px', overflow: 'hidden', aspectRatio: '16/9', maxWidth: '480px', margin: '0 auto 1.5rem auto', border: '2px solid rgba(255,255,255,0.2)' }}>
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/hMLHsN4DKlc"
          title="How to play Two Truths and a Lie | ESL Games & Activities"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ display: 'block' }}
        />
      </div>

      <p className="subtitle-text" style={{ marginBottom: '1.25rem', color: '#fff' }}>
        "Hi, my name is Alex. Here are my 3 statements. <strong>Can you find the lie?</strong>"
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem', alignItems: 'center' }}>
        {lines.map((line) => {
          let bgColor = 'rgba(255, 255, 255, 0.15)';
          let borderColor = 'rgba(255, 255, 255, 0.3)';
          
          if (revealed) {
            if (line.isLie) {
              bgColor = 'var(--color-error)';
              borderColor = 'var(--color-error)';
            } else {
              bgColor = 'var(--color-success)';
              borderColor = 'var(--color-success)';
            }
          }

          return (
            <motion.button
              key={line.id}
              onClick={() => handleGuess(line)}
              whileHover={!revealed ? { scale: 1.02, backgroundColor: 'rgba(255,255,255,0.3)' } : {}}
              whileTap={!revealed ? { scale: 0.98 } : {}}
              style={{
                width: '100%',
                maxWidth: '500px',
                padding: '1rem 1.25rem',
                fontSize: '1.1rem',
                fontWeight: '700',
                borderRadius: '12px',
                border: `2px solid ${borderColor}`,
                background: bgColor,
                color: 'white',
                cursor: revealed ? 'default' : 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'Outfit, sans-serif'
              }}
            >
              <span>{line.text}</span>
              {revealed && (
                <motion.span 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  style={{ fontSize: '1rem' }}
                >
                  {line.isLie ? '❌ LIE!' : '✅ TRUTH'}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      <div style={{ height: '40px', marginBottom: '1rem' }}>
        {revealed && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--color-accent)' }}>
            {selectedGuess === 3 ? "Great job! You found the lie! 🎉" : "Oops! The lie was the homework! 😅"}
          </motion.div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
        <button className="btn-secondary" onClick={prevStep}>Back</button>
        {revealed && (
           <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} className="btn-primary" onClick={nextStep}>
             Your Turn! 🎤
           </motion.button>
        )}
      </div>
    </motion.div>
  );
}
