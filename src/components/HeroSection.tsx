'use client';

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useState, useCallback } from 'react';
import ChatInterface from './ChatInterface';

// One easing family for the whole entrance so it reads as a single gesture.
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  const [chatMode, setChatMode] = useState(false);
  const reduce = useReducedMotion();

  const handleChatModeChange = useCallback((active: boolean) => setChatMode(active), []);

  // Lead (headline) first, support (subtext, chat) overlap right behind it.
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: reduce ? 0 : delay, ease },
  });

  return (
    <section
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: chatMode ? 'flex-end' : 'center',
        padding: '0 28px',
        transition: 'justify-content 0.4s ease',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '860px',
          margin: '0 auto',
          paddingTop: chatMode ? '80px' : '96px',
          paddingBottom: chatMode ? '32px' : '56px',
          display: 'flex',
          flexDirection: 'column',
          height: chatMode ? 'calc(100dvh - 20px)' : 'auto',
          transition: 'all 0.4s ease',
        }}
      >
        <AnimatePresence>
          {!chatMode && (
            <motion.div
              exit={{ opacity: 0, height: 0, marginBottom: 0, overflow: 'hidden' }}
              transition={{ duration: 0.3, ease }}
              style={{ marginBottom: '44px' }}
            >
              <motion.h1
                {...rise(0)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(40px, 6.4vw, 68px)',
                  fontWeight: 500,
                  lineHeight: 1.05,
                  color: 'var(--text-primary)',
                  margin: 0,
                }}
              >
                Shivang Dwivedi
                <br />
                <span style={{ color: 'var(--text-accent)' }}>builds the AI behind Beat22.</span>
              </motion.h1>

              <motion.p
                {...rise(0.08)}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '17px',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                  maxWidth: '520px',
                  margin: '22px 0 0',
                }}
              >
                CTO and founding engineer. Search, ads ranking, audio AI and streaming infrastructure. Ask the assistant anything about the work.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          {...rise(chatMode ? 0 : 0.14)}
          style={{ flex: chatMode ? 1 : undefined, display: 'flex', flexDirection: 'column', minHeight: 0 }}
        >
          <ChatInterface onChatModeChange={handleChatModeChange} />
        </motion.div>
      </div>
    </section>
  );
}
