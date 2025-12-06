import { useState, useEffect } from "react";
import { Shield, Lock, CheckCircle, Zap } from "lucide-react";

const SafeTalkLoader = ({ onComplete }) => {
  const [showEnterPrompt, setShowEnterPrompt] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [systemChecks] = useState([
    { label: "Initializing Security Protocols", duration: 600 },
    { label: "Loading AI Detection Engine", duration: 800 },
    { label: "Establishing Secure Connection", duration: 700 },
    { label: "System Ready", duration: 500 },
  ]);
  const [completedChecks, setCompletedChecks] = useState([]);

  useEffect(() => {
    let delay = 400;
    systemChecks.forEach((check, index) => {
      delay += check.duration;
      setTimeout(() => {
        setCompletedChecks((prev) => [...prev, index]);
        setLoadingStage(index + 1);
      }, delay);
    });

    setTimeout(() => {
      setShowEnterPrompt(true);
    }, delay + 400);
  }, [systemChecks]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter" && showEnterPrompt && !fadeOut) {
        setFadeOut(true);
        setTimeout(() => {
          onComplete();
        }, 600);
      }
    };

    if (showEnterPrompt) {
      window.addEventListener("keydown", handleKeyPress);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [showEnterPrompt, fadeOut, onComplete]);

  const styles = {
    container: {
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0a0e27 0%, #0d1238 50%, #0a0e27 100%)',
      transition: 'all 0.7s',
      opacity: fadeOut ? 0 : 1,
      transform: fadeOut ? 'scale(0.95)' : 'scale(1)',
    },
    gridBackground: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      opacity: 0.03,
    },
    grid: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `
        linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px),
        linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)
      `,
      backgroundSize: '60px 60px',
      animation: 'pulse 2s ease-in-out infinite',
    },
    scanLine: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      opacity: 0.1,
      pointerEvents: 'none',
    },
    scanLineInner: {
      position: 'absolute',
      width: '100%',
      height: '1px',
      background: 'linear-gradient(90deg, transparent, #3b82f6, transparent)',
      animation: 'slideScan 4s linear infinite',
    },
    cornerTL: {
      position: 'absolute',
      top: '24px',
      left: '24px',
      width: '80px',
      height: '80px',
    },
    cornerTR: {
      position: 'absolute',
      top: '24px',
      right: '24px',
      width: '80px',
      height: '80px',
    },
    cornerBL: {
      position: 'absolute',
      bottom: '24px',
      left: '24px',
      width: '80px',
      height: '80px',
    },
    cornerBR: {
      position: 'absolute',
      bottom: '24px',
      right: '24px',
      width: '80px',
      height: '80px',
    },
    mainContent: {
      position: 'relative',
      zIndex: 10,
      textAlign: 'center',
      maxWidth: '896px',
      padding: '0 24px',
    },
    topBadge: {
      marginBottom: '40px',
      display: 'flex',
      justifyContent: 'center',
      animation: 'fadeIn 0.8s ease-out forwards',
    },
    badgeOuter: {
      position: 'relative',
    },
    badgeGlow: {
      position: 'absolute',
      inset: '-4px',
      background: 'linear-gradient(90deg, #3b82f6, #60a5fa)',
      borderRadius: '9999px',
      filter: 'blur(8px)',
      opacity: 0.3,
      transition: 'opacity 0.5s',
    },
    badge: {
      position: 'relative',
      background: 'rgba(13, 18, 56, 0.8)',
      backdropFilter: 'blur(40px)',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      borderRadius: '9999px',
      padding: '10px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    badgeText: {
      color: '#3b82f6',
      fontWeight: 600,
      fontSize: '14px',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    },
    shieldContainer: {
      marginBottom: '48px',
      display: 'flex',
      justifyContent: 'center',
    },
    shieldOuter: {
      position: 'relative',
    },
    rotatingRing: {
      position: 'absolute',
      inset: '-32px',
      width: 'calc(100% + 64px)',
      height: 'calc(100% + 64px)',
    },
    rotatingRingInner: {
      width: '100%',
      height: '100%',
      border: '2px solid rgba(59, 130, 246, 0.2)',
      borderRadius: '9999px',
      animation: 'spinSlow 30s linear infinite',
    },
    pulsingRing: {
      position: 'absolute',
      inset: '-16px',
      width: 'calc(100% + 32px)',
      height: 'calc(100% + 32px)',
    },
    pulsingRingInner: {
      width: '100%',
      height: '100%',
      border: '1px solid rgba(59, 130, 246, 0.3)',
      borderRadius: '9999px',
      animation: 'glowPulse 2s ease-in-out infinite',
    },
    shieldBg: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), transparent)',
      borderRadius: '24px',
      filter: 'blur(40px)',
    },
    shieldCard: {
      position: 'relative',
      background: 'linear-gradient(135deg, rgba(13, 18, 56, 0.8), rgba(20, 27, 77, 0.8), rgba(13, 18, 56, 0.8))',
      backdropFilter: 'blur(60px)',
      border: '2px solid rgba(59, 130, 246, 0.4)',
      borderRadius: '24px',
      padding: '48px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    },
    cornerDot: {
      position: 'absolute',
      width: '8px',
      height: '8px',
      background: '#10b981',
      borderRadius: '9999px',
      animation: 'pulse 2s ease-in-out infinite',
    },
    titleContainer: {
      marginBottom: '24px',
      animation: 'scaleIn 0.8s ease-out forwards',
      animationDelay: '0.3s',
      opacity: 0,
    },
    title: {
      fontSize: '5rem',
      fontWeight: 700,
      marginBottom: '16px',
      background: 'linear-gradient(90deg, white, #60a5fa, white)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      letterSpacing: '-0.025em',
    },
    subtitle: {
      fontSize: '1.25rem',
      color: 'rgba(96, 165, 250, 0.8)',
      fontWeight: 300,
      letterSpacing: '0.025em',
    },
    versionContainer: {
      marginBottom: '48px',
      display: 'flex',
      justifyContent: 'center',
      gap: '12px',
      animation: 'fadeInUp 0.8s ease-out forwards',
      animationDelay: '0.5s',
      opacity: 0,
    },
    versionBadge: {
      background: 'rgba(13, 18, 56, 0.5)',
      backdropFilter: 'blur(4px)',
      border: '1px solid rgba(59, 130, 246, 0.2)',
      borderRadius: '8px',
      padding: '6px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    versionText: {
      fontSize: '12px',
      color: 'rgba(59, 130, 246, 0.7)',
      fontFamily: 'monospace',
      letterSpacing: '0.05em',
    },
    checksContainer: {
      maxWidth: '512px',
      margin: '0 auto',
      animation: 'fadeInUp 0.8s ease-out forwards',
      animationDelay: '0.7s',
      opacity: 0,
    },
    checksCard: {
      background: 'rgba(13, 18, 56, 0.3)',
      backdropFilter: 'blur(40px)',
      border: '1px solid rgba(59, 130, 246, 0.2)',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    },
    checkItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      transition: 'all 0.5s',
    },
    spinner: {
      width: '20px',
      height: '20px',
      border: '2px solid rgba(59, 130, 246, 0.4)',
      borderTopColor: '#3b82f6',
      borderRadius: '9999px',
      animation: 'spin 1s linear infinite',
      flexShrink: 0,
    },
    checkLabel: {
      textAlign: 'left',
      fontWeight: 500,
      transition: 'color 0.3s',
    },
    successIndicator: {
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
    },
    successDot: {
      width: '8px',
      height: '8px',
      background: '#10b981',
      borderRadius: '9999px',
      animation: 'pulse 2s ease-in-out infinite',
    },
    successText: {
      color: '#10b981',
      fontWeight: 600,
      fontSize: '14px',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    },
    promptContainer: {
      animation: 'scaleIn 0.8s ease-out forwards',
      opacity: 0,
    },
    promptOuter: {
      maxWidth: '512px',
      margin: '0 auto',
    },
    promptGlow: {
      position: 'absolute',
      inset: '-4px',
      background: 'linear-gradient(90deg, #3b82f6, #60a5fa, #3b82f6)',
      borderRadius: '16px',
      filter: 'blur(12px)',
      opacity: 0.3,
      transition: 'opacity 0.5s',
    },
    promptCard: {
      position: 'relative',
      background: 'linear-gradient(135deg, rgba(13, 18, 56, 0.8), rgba(20, 27, 77, 0.6), rgba(13, 18, 56, 0.8))',
      backdropFilter: 'blur(60px)',
      border: '2px solid rgba(59, 130, 246, 0.4)',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    },
    promptText: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '1.125rem',
      fontWeight: 500,
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      flexWrap: 'wrap',
    },
    enterKeyOuter: {
      position: 'relative',
    },
    enterKeyGlow: {
      position: 'absolute',
      inset: '-4px',
      background: 'linear-gradient(90deg, #3b82f6, #60a5fa)',
      borderRadius: '12px',
      filter: 'blur(4px)',
      opacity: 0.5,
      transition: 'opacity 0.3s',
    },
    enterKey: {
      position: 'relative',
      background: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
      color: 'white',
      padding: '12px 32px',
      borderRadius: '12px',
      fontWeight: 700,
      fontSize: '1.25rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
      border: '2px solid rgba(96, 165, 250, 0.5)',
      transform: 'scale(1)',
      transition: 'transform 0.3s',
      fontFamily: 'monospace',
      cursor: 'pointer',
    },
    divider: {
      width: '100%',
      height: '1px',
      background: 'linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.4), transparent)',
    },
    securityNotice: {
      marginTop: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      fontSize: '12px',
      color: 'rgba(96, 165, 250, 0.5)',
      letterSpacing: '0.025em',
    },
  };

  return (
    <div style={styles.container}>
      {/* Grid Background */}
      <div style={styles.gridBackground}>
        <div style={styles.grid} />
      </div>

      {/* Floating Particles with trails */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
              background: i % 3 === 0 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(59, 130, 246, 0.4)',
              borderRadius: '9999px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatComplex ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              boxShadow: i % 3 === 0 ? '0 0 10px rgba(16, 185, 129, 0.5)' : '0 0 10px rgba(59, 130, 246, 0.5)',
            }}
          />
        ))}
      </div>

      {/* Moving Wave Effects */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: 0.15 }}>
        <div style={{
          position: 'absolute',
          width: '200%',
          height: '200%',
          top: '-50%',
          left: '-50%',
          background: 'radial-gradient(circle at 30% 50%, rgba(59, 130, 246, 0.3), transparent 50%)',
          animation: 'wave1 15s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          width: '200%',
          height: '200%',
          top: '-50%',
          left: '-50%',
          background: 'radial-gradient(circle at 70% 50%, rgba(16, 185, 129, 0.2), transparent 50%)',
          animation: 'wave2 20s ease-in-out infinite',
        }} />
      </div>

      {/* Orbiting Dots */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: '600px', height: '600px' }}>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: '6px',
                height: '6px',
                background: i % 2 === 0 ? '#3b82f6' : '#10b981',
                borderRadius: '9999px',
                top: '50%',
                left: '50%',
                transformOrigin: '0 0',
                animation: `orbit ${10 + i * 2}s linear infinite`,
                animationDelay: `${i * 0.5}s`,
                boxShadow: i % 2 === 0 ? '0 0 15px rgba(59, 130, 246, 0.8)' : '0 0 15px rgba(16, 185, 129, 0.8)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Scan Line */}
      <div style={styles.scanLine}>
        <div style={styles.scanLineInner} />
        <div style={{ 
          position: 'absolute', 
          width: '100%', 
          height: '2px', 
          background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.6), transparent)',
          animation: 'slideScan2 5s linear infinite',
          animationDelay: '1s',
        }} />
        <div style={{ 
          position: 'absolute', 
          width: '2px', 
          height: '100%', 
          background: 'linear-gradient(180deg, transparent, rgba(59, 130, 246, 0.4), transparent)',
          animation: 'slideVertical 6s linear infinite',
        }} />
      </div>

      {/* Corner Decorations */}
      <div style={styles.cornerTL}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '2px', background: 'linear-gradient(90deg, #3b82f6, transparent)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '2px', background: 'linear-gradient(180deg, #3b82f6, transparent)' }} />
      </div>
      <div style={styles.cornerTR}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '100%', height: '2px', background: 'linear-gradient(270deg, #3b82f6, transparent)' }} />
        <div style={{ position: 'absolute', top: 0, right: 0, height: '100%', width: '2px', background: 'linear-gradient(180deg, #3b82f6, transparent)' }} />
      </div>
      <div style={styles.cornerBL}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '2px', background: 'linear-gradient(90deg, #3b82f6, transparent)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, height: '100%', width: '2px', background: 'linear-gradient(0deg, #3b82f6, transparent)' }} />
      </div>
      <div style={styles.cornerBR}>
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: '100%', height: '2px', background: 'linear-gradient(270deg, #3b82f6, transparent)' }} />
        <div style={{ position: 'absolute', bottom: 0, right: 0, height: '100%', width: '2px', background: 'linear-gradient(0deg, #3b82f6, transparent)' }} />
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Top Badge */}
        <div style={styles.topBadge}>
          <div style={styles.badgeOuter}>
            <div style={styles.badgeGlow} />
            <div style={styles.badge}>
              <Lock size={16} color="#3b82f6" />
              <span style={styles.badgeText}>Secure Authentication</span>
              <div style={{ width: '6px', height: '6px', background: '#10b981', borderRadius: '9999px', animation: 'pulse 2s ease-in-out infinite' }} />
            </div>
          </div>
        </div>

        {/* Shield */}
        <div style={styles.shieldContainer}>
          <div style={styles.shieldOuter}>
            <div style={styles.rotatingRing}>
              <div style={styles.rotatingRingInner} />
            </div>
            <div style={styles.pulsingRing}>
              <div style={styles.pulsingRingInner} />
            </div>
            {/* Additional rotating ring */}
            <div style={{ position: 'absolute', inset: '-24px', width: 'calc(100% + 48px)', height: 'calc(100% + 48px)' }}>
              <div style={{
                width: '100%',
                height: '100%',
                border: '1px dashed rgba(16, 185, 129, 0.3)',
                borderRadius: '9999px',
                animation: 'spinReverse 25s linear infinite',
              }} />
            </div>
            <div>
              <div style={styles.shieldBg} />
              <div style={styles.shieldCard}>
                <Shield size={128} color="#3b82f6" strokeWidth={1.5} style={{ filter: 'drop-shadow(0 0 30px rgba(59, 130, 246, 0.5))', animation: 'breathe 3s ease-in-out infinite' }} />
                
                {/* Animated circuit lines inside shield */}
                <div style={{ position: 'absolute', inset: '20px', opacity: 0.3, pointerEvents: 'none' }}>
                  <svg width="100%" height="100%" style={{ position: 'absolute' }}>
                    <line x1="10%" y1="30%" x2="40%" y2="30%" stroke="#3b82f6" strokeWidth="1" style={{ animation: 'drawLine 2s ease-in-out infinite' }} />
                    <line x1="60%" y1="30%" x2="90%" y2="30%" stroke="#10b981" strokeWidth="1" style={{ animation: 'drawLine 2s ease-in-out infinite', animationDelay: '0.5s' }} />
                    <line x1="10%" y1="70%" x2="40%" y2="70%" stroke="#10b981" strokeWidth="1" style={{ animation: 'drawLine 2s ease-in-out infinite', animationDelay: '1s' }} />
                    <line x1="60%" y1="70%" x2="90%" y2="70%" stroke="#3b82f6" strokeWidth="1" style={{ animation: 'drawLine 2s ease-in-out infinite', animationDelay: '1.5s' }} />
                    <circle cx="40%" cy="30%" r="2" fill="#3b82f6" style={{ animation: 'pulse 1.5s ease-in-out infinite' }} />
                    <circle cx="60%" cy="30%" r="2" fill="#10b981" style={{ animation: 'pulse 1.5s ease-in-out infinite', animationDelay: '0.5s' }} />
                    <circle cx="40%" cy="70%" r="2" fill="#10b981" style={{ animation: 'pulse 1.5s ease-in-out infinite', animationDelay: '1s' }} />
                    <circle cx="60%" cy="70%" r="2" fill="#3b82f6" style={{ animation: 'pulse 1.5s ease-in-out infinite', animationDelay: '1.5s' }} />
                  </svg>
                </div>
                
                <div style={{ ...styles.cornerDot, top: '12px', left: '12px' }} />
                <div style={{ ...styles.cornerDot, top: '12px', right: '12px', animationDelay: '0.5s' }} />
                <div style={{ ...styles.cornerDot, bottom: '12px', left: '12px', animationDelay: '1s' }} />
                <div style={{ ...styles.cornerDot, bottom: '12px', right: '12px', animationDelay: '1.5s' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Title */}
        <div style={styles.titleContainer}>
          <h1 style={styles.title}>SafeTalk</h1>
          <p style={styles.subtitle}>AI-Powered Fraud Detection System</p>
        </div>

        {/* Version Badges */}
        <div style={styles.versionContainer}>
          <div style={styles.versionBadge}>
            <Zap size={12} color="#10b981" />
            <span style={styles.versionText}>v2.0</span>
          </div>
          <div style={{ ...styles.versionBadge, borderColor: 'rgba(16, 185, 129, 0.2)' }}>
            <span style={{ ...styles.versionText, color: '#10b981' }}>SECURE</span>
          </div>
        </div>

        {/* System Checks */}
        {!showEnterPrompt && (
          <div style={styles.checksContainer}>
            <div style={styles.checksCard}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {systemChecks.map((check, index) => (
                  <div
                    key={index}
                    style={{
                      ...styles.checkItem,
                      opacity: completedChecks.includes(index) ? 1 : 0.3,
                      transform: completedChecks.includes(index) ? 'translateX(0)' : 'translateX(-8px)',
                    }}
                  >
                    {completedChecks.includes(index) ? (
                      <CheckCircle size={20} color="#10b981" style={{ flexShrink: 0, filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.5))' }} />
                    ) : (
                      <div style={styles.spinner} />
                    )}
                    <span style={{ ...styles.checkLabel, color: completedChecks.includes(index) ? 'white' : 'rgba(96, 165, 250, 0.4)' }}>
                      {check.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Enter Prompt */}
        {showEnterPrompt && (
          <div style={styles.promptContainer}>
            <div style={styles.promptOuter}>
              <div style={styles.successIndicator}>
                <div style={styles.successDot} />
                <p style={styles.successText}>System Initialized</p>
                <div style={{ ...styles.successDot, animationDelay: '0.5s' }} />
              </div>

              <div style={{ position: 'relative' }}>
                <div style={styles.promptGlow} />
                <div style={styles.promptCard}>
                  <p style={styles.promptText}>
                    Press
                    <kbd style={styles.enterKeyOuter}>
                      <div style={styles.enterKeyGlow} />
                      <div style={styles.enterKey}>ENTER</div>
                    </kbd>
                    to continue
                  </p>
                  <div style={styles.divider} />
                </div>
              </div>

              <div style={styles.securityNotice}>
                <Lock size={14} />
                <span>End-to-End Encrypted • 256-bit Security</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.95); }
        }
        @keyframes slideScan {
          0% { top: -10%; }
          100% { top: 110%; }
        }
        @keyframes slideScan2 {
          0% { top: -10%; }
          100% { top: 110%; }
        }
        @keyframes slideVertical {
          0% { left: -10%; }
          100% { left: 110%; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes floatComplex {
          0% { transform: translate(0, 0) scale(1); opacity: 0.4; }
          25% { transform: translate(30px, -30px) scale(1.2); opacity: 0.8; }
          50% { transform: translate(-20px, -60px) scale(0.8); opacity: 0.6; }
          75% { transform: translate(-40px, -30px) scale(1.1); opacity: 0.7; }
          100% { transform: translate(0, 0) scale(1); opacity: 0.4; }
        }
        @keyframes wave1 {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-50px, 30px) rotate(180deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }
        @keyframes wave2 {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(50px, -30px) rotate(-180deg); }
          100% { transform: translate(0, 0) rotate(-360deg); }
        }
        @keyframes orbit {
          0% { transform: translate(-50%, -50%) rotate(0deg) translateX(300px) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg) translateX(300px) rotate(-360deg); }
        }
        @keyframes breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes drawLine {
          0%, 100% { stroke-dasharray: 0, 100; opacity: 0.3; }
          50% { stroke-dasharray: 100, 0; opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default SafeTalkLoader;