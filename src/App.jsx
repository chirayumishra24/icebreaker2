import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Maximize2, Minimize2 } from 'lucide-react';
import Background3D from './components/Background3D';

// Steps
import Welcome from './components/steps/Welcome';
import WarmUp from './components/steps/WarmUp';
import Introduction from './components/steps/Introduction';
import Demonstration from './components/steps/Demonstration';
import StudentParticipation from './components/steps/StudentParticipation';
import Closure from './components/steps/Closure';

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => Math.max(0, prev - 1));
  const goToStep = (index) => {
    if (index <= currentStep + 1 && index >= 0 && index <= 5) {
      setCurrentStep(index);
    }
  };

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  return (
    <div className="app-container">
      <Background3D currentStep={currentStep} onIslandClick={goToStep} />
      
      <div className="ui-layer">
        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingTop: '1rem', position: 'relative' }}>
          {/* Step indicator */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['Welcome', 'Warm-Up', 'Intro', 'Demo', 'Your Turn', 'Closure'].map((label, i) => (
              <div
                key={i}
                onClick={() => goToStep(i)}
                style={{
                  padding: '0.3rem 0.75rem',
                  borderRadius: '99px',
                  background: currentStep === i ? 'var(--color-accent)' : (i <= currentStep + 1 ? 'rgba(255,255,255,0.2)' : 'rgba(100,100,100,0.3)'),
                  color: currentStep === i ? '#000' : (i <= currentStep + 1 ? '#fff' : '#888'),
                  fontWeight: '700',
                  fontSize: '0.7rem',
                  cursor: i <= currentStep + 1 ? 'pointer' : 'not-allowed',
                  transition: 'all 0.3s',
                  backdropFilter: 'blur(8px)',
                  border: currentStep === i ? '2px solid var(--color-accent)' : '2px solid rgba(255,255,255,0.1)',
                }}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Fullscreen button — top right */}
          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Go Fullscreen'}
            style={{
              position: 'absolute',
              right: '1rem',
              top: '1rem',
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255,255,255,0.25)',
              borderRadius: '12px',
              color: '#fff',
              padding: '0.5rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.3)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
        </div>

        <div style={{ padding: '1rem 5%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', flex: 1, overflowY: 'auto' }}>
          <div style={{ width: '100%', maxWidth: '650px', marginLeft: 'max(1rem, 5vw)' }}>
            <AnimatePresence mode="wait">
              {currentStep === 0 && <Welcome key="step0" nextStep={nextStep} />}
              {currentStep === 1 && <WarmUp key="step1" nextStep={nextStep} prevStep={prevStep} />}
              {currentStep === 2 && <Introduction key="step2" nextStep={nextStep} prevStep={prevStep} />}
              {currentStep === 3 && <Demonstration key="step3" nextStep={nextStep} prevStep={prevStep} />}
              {currentStep === 4 && <StudentParticipation key="step4" nextStep={nextStep} prevStep={prevStep} />}
              {currentStep === 5 && <Closure key="step5" prevStep={prevStep} />}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
