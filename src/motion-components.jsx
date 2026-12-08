import React, { createContext, useContext, useRef, useCallback } from 'react';
import { motion, useScroll, useSpring, useReducedMotion, useInView } from 'motion/react';

function useRevealRef(externalRef, amount = 'some') {
  const localRef = useRef(null);
  const inView = useInView(localRef, { once: true, amount });
  const setRefs = useCallback((node) => {
    localRef.current = node;
    if (typeof externalRef === 'function') externalRef(node);
    else if (externalRef && typeof externalRef === 'object') externalRef.current = node;
  }, [externalRef]);
  return [setRefs, inView];
}

export const IntroReadyContext = createContext(true);
export const MotionRevealContext = createContext(true);

// Shared easing for the page reveals.

export const LUXURY_EASE = [0.25, 1, 0.35, 1];

/**
 * 1. Global Reading & Scroll Progress Bar
 * Pinned at the top of the viewport with a silky spring and brand gradient.
 */
export function MotionScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="motion-scroll-progress-bar"
      style={{
        scaleX: reduce ? scrollYProgress : scaleX,
        transformOrigin: '0% 50%',
      }}
      aria-hidden="true"
    />
  );
}

/**
 * 2. Editorial Masked Headline Split-Word Reveal
 * Words emerge with deliberate, smooth, editorial pacing behind an overflow mask.
 * Neither too fast nor sluggish — calibrated for luxury D2C e-commerce.
 */
export function MotionHeading({
  children,
  as = 'h2',
  delay = 0,
  className = '',
  id,
  style = {},
  ref: externalRef,
  ...props
}) {
  const reduce = useReducedMotion();
  const introReady = useContext(IntroReadyContext);
  const revealEnabled = useContext(MotionRevealContext);
  const Tag = motion[as] || motion.h2;
  const [setRefs, inView] = useRevealRef(externalRef, 'some');

  if (reduce || !revealEnabled) {
    return (
      <Tag id={id} className={`motion-heading ${className}`} style={style} {...props}>
        {children}
      </Tag>
    );
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.035,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.62,
        ease: LUXURY_EASE,
      },
    },
  };

  let globalWordIndex = 0;

  function renderNodes(node) {
    if (typeof node === 'string') {
      const words = node.split(/(\s+)/);
      return words.map((chunk) => {
        if (/^\s+$/.test(chunk)) {
          return ' ';
        }
        if (!chunk) return null;
        const idx = globalWordIndex++;
        return (
          <span
            key={`word-${idx}`}
            className="motion-word-wrap"
          >
            <motion.span
              className="motion-word"
              variants={wordVariants}
            >
              {chunk}
            </motion.span>
          </span>
        );
      });
    }

    if (React.isValidElement(node)) {
      if (node.type === 'br') {
        return <br key={`br-${globalWordIndex++}`} />;
      }
      if (node.props?.className?.includes('period')) {
        const idx = globalWordIndex++;
        return (
          <span
            key={`period-${idx}`}
            className="motion-word-wrap"
          >
            <motion.span
              className={`motion-word ${node.props.className || ''}`}
              variants={wordVariants}
            >
              {node.props.children || '.'}
            </motion.span>
          </span>
        );
      }
      if (typeof node.props?.children === 'string') {
        const words = node.props.children.split(/(\s+)/);
        return words.map((chunk) => {
          if (/^\s+$/.test(chunk)) return ' ';
          if (!chunk) return null;
          const idx = globalWordIndex++;
          return (
            <span
              key={`elem-${idx}`}
              className="motion-word-wrap"
            >
              <motion.span
                className="motion-word"
                variants={wordVariants}
              >
                {React.cloneElement(node, { ...node.props, key: undefined }, chunk)}
              </motion.span>
            </span>
          );
        });
      }
      if (node.props?.children) {
        return React.cloneElement(
          node,
          { ...node.props, key: node.key || `nested-${globalWordIndex++}` },
          React.Children.map(node.props.children, renderNodes)
        );
      }
      return node;
    }

    if (Array.isArray(node)) {
      return node.map(renderNodes);
    }

    return node;
  }

  return (
    <Tag
      ref={setRefs}
      id={id}
      className={`motion-heading ${className}`}
      style={style}
      initial="hidden"
      animate={introReady && inView ? "visible" : "hidden"}
      variants={containerVariants}
      {...props}
    >
      {React.Children.map(children, renderNodes)}
    </Tag>
  );
}

/**
 * 3. Body Copy, Subtitles & Descriptions
 * Text gently lifts up with crisp opacity and deliberate luxury pacing.
 */
export function MotionBody({
  children,
  as = 'p',
  delay = 0,
  duration = 0.62,
  distance = 18,
  className = '',
  style = {},
  initial: initialProp,
  whileInView: _whileInView,
  viewport: _viewport,
  ref: externalRef,
  ...props
}) {
  const reduce = useReducedMotion();
  const introReady = useContext(IntroReadyContext);
  const revealEnabled = useContext(MotionRevealContext);
  const Tag = motion[as] || motion.p;
  const [setRefs, inView] = useRevealRef(externalRef, 'some');
  const disabled = reduce || !revealEnabled || initialProp === false;
  const hiddenState = initialProp && typeof initialProp === 'object' ? initialProp : { opacity: 0, y: distance };

  return (
    <Tag
      ref={setRefs}
      className={`motion-body ${className}`}
      style={style}
      initial={disabled ? false : hiddenState}
      animate={disabled ? undefined : (introReady && inView ? { opacity: 1, y: 0 } : hiddenState)}
      transition={reduce ? { duration: 0, delay: 0 } : { duration, delay, ease: LUXURY_EASE }}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * 4. Pill / Badge / Stamp
 * Keeps small labels at their intended size while they fade into view.
 */
export function MotionPill({
  children,
  as = 'span',
  delay = 0,
  className = '',
  style = {},
  initial: initialProp,
  whileInView: _whileInView,
  viewport: _viewport,
  ref: externalRef,
  ...props
}) {
  const reduce = useReducedMotion();
  const introReady = useContext(IntroReadyContext);
  const revealEnabled = useContext(MotionRevealContext);
  const Tag = motion[as] || motion.span;
  const [setRefs, inView] = useRevealRef(externalRef, 'some');
  const disabled = reduce || !revealEnabled || initialProp === false;
  const hiddenState = initialProp && typeof initialProp === 'object' ? initialProp : { opacity: 0, y: 5 };

  return (
    <Tag
      ref={setRefs}
      className={`motion-pill ${className}`}
      style={style}
      initial={disabled ? false : hiddenState}
      animate={disabled ? undefined : (introReady && inView ? { opacity: 1, y: 0 } : hiddenState)}
      transition={reduce ? { duration: 0, delay: 0 } : { duration: 0.48, delay, ease: LUXURY_EASE }}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * 5. Cards & Bento Units
 * A restrained lift avoids spring bounce and keeps card shadows steady.
 */
export function MotionCard({
  children,
  as = 'article',
  delay = 0,
  duration = 0.62,
  className = '',
  style = {},
  hoverLift = true,
  initial: initialProp,
  whileInView: _whileInView,
  viewport: _viewport,
  ref: externalRef,
  ...props
}) {
  const reduce = useReducedMotion();
  const introReady = useContext(IntroReadyContext);
  const revealEnabled = useContext(MotionRevealContext);
  const Tag = motion[as] || motion.article;
  const [setRefs, inView] = useRevealRef(externalRef, 'some');
  const disabled = reduce || !revealEnabled || initialProp === false;
  const hiddenState = initialProp && typeof initialProp === 'object' ? initialProp : { opacity: 0, y: 18 };

  return (
    <Tag
      ref={setRefs}
      className={`motion-card ${className}`}
      style={style}
      initial={disabled ? false : hiddenState}
      animate={disabled ? undefined : (introReady && inView ? { opacity: 1, y: 0 } : hiddenState)}
      transition={reduce ? { duration: 0, delay: 0 } : { duration, delay, ease: LUXURY_EASE }}
      whileHover={
        reduce || !hoverLift
          ? undefined
          : { y: -3, transition: { duration: 0.22, ease: LUXURY_EASE } }
      }
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * 6. Visual Media & Images
 * Reveals image surfaces without scaling their borders or shadows.
 */
export function MotionImage({
  children,
  as = 'figure',
  delay = 0,
  duration = 0.66,
  className = '',
  style = {},
  initial: initialProp,
  whileInView: _whileInView,
  viewport: _viewport,
  ref: externalRef,
  ...props
}) {
  const reduce = useReducedMotion();
  const introReady = useContext(IntroReadyContext);
  const revealEnabled = useContext(MotionRevealContext);
  const Tag = motion[as] || motion.figure;
  const [setRefs, inView] = useRevealRef(externalRef, 'some');
  const disabled = reduce || !revealEnabled || initialProp === false;
  const hiddenState = initialProp && typeof initialProp === 'object' ? initialProp : { opacity: 0, y: 12 };

  return (
    <Tag
      ref={setRefs}
      className={`motion-image ${className}`}
      style={style}
      initial={disabled ? false : hiddenState}
      animate={disabled ? undefined : (introReady && inView ? { opacity: 1, y: 0 } : hiddenState)}
      transition={reduce ? { duration: 0, delay: 0 } : { duration, delay, ease: LUXURY_EASE }}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * 7. Buttons & Action Links (Entrance & Press Feedback)
 * Entrance reveal and tap feedback; the button surface owns its CSS hover.
 */
export function MotionButton({
  children,
  as = 'div',
  delay = 0,
  duration = 0.52,
  tap = true,
  className = '',
  style = {},
  initial: initialProp,
  whileInView: _whileInView,
  viewport: _viewport,
  ref: externalRef,
  ...props
}) {
  const reduce = useReducedMotion();
  const introReady = useContext(IntroReadyContext);
  const revealEnabled = useContext(MotionRevealContext);
  const Tag = motion[as] || motion.div;
  const [setRefs, inView] = useRevealRef(externalRef, 'some');
  const disabled = reduce || !revealEnabled || initialProp === false;
  const hiddenState = initialProp && typeof initialProp === 'object' ? initialProp : { opacity: 0, y: 14 };

  return (
    <Tag
      ref={setRefs}
      className={`motion-button ${className}`}
      style={style}
      initial={disabled ? false : hiddenState}
      animate={disabled ? undefined : (introReady && inView ? { opacity: 1, y: 0 } : hiddenState)}
      transition={reduce ? { duration: 0, delay: 0 } : { duration, delay, ease: LUXURY_EASE }}
      whileTap={!reduce && tap ? { scale: 0.985, transition: { duration: 0.12, ease: LUXURY_EASE } } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * 8. Stat Numbers & Metric Badges
 */
export function MotionMetric({
  children,
  as = 'div',
  delay = 0,
  className = '',
  style = {},
  initial: initialProp,
  whileInView: _whileInView,
  viewport: _viewport,
  ref: externalRef,
  ...props
}) {
  const reduce = useReducedMotion();
  const introReady = useContext(IntroReadyContext);
  const revealEnabled = useContext(MotionRevealContext);
  const Tag = motion[as] || motion.div;
  const [setRefs, inView] = useRevealRef(externalRef, 'some');
  const disabled = reduce || !revealEnabled || initialProp === false;
  const hiddenState = initialProp && typeof initialProp === 'object' ? initialProp : { opacity: 0, y: 8 };

  return (
    <Tag
      ref={setRefs}
      className={`motion-metric ${className}`}
      style={style}
      initial={disabled ? false : hiddenState}
      animate={disabled ? undefined : (introReady && inView ? { opacity: 1, y: 0 } : hiddenState)}
      transition={reduce ? { duration: 0, delay: 0 } : { duration: 0.5, delay, ease: LUXURY_EASE }}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * 9. Ambient Floating Elements (Icons, Badges, Stickers)
 * Continuous subtle breathing and gentle floating physics.
 */
export function MotionFloat({
  children,
  className = '',
  style = {},
  duration = 5.2,
  amplitude = 5,
  ...props
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div className={className} style={style} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      animate={{
        y: [-amplitude, amplitude, -amplitude],
        rotate: [-0.5, 0.5, -0.5],
      }}
      transition={{
        repeat: Infinity,
        duration,
        ease: 'easeInOut',
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
