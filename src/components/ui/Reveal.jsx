import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '../../lib/motion';

const DEFAULT_VIEWPORT = { once: true, amount: 0.15 };
const FADE_DURATION = 0.5;

/**
 * Subtle scroll reveal: fades from opacity 0 -> 1 with a smooth 16px upward
 * slide once when entering the viewport. Respects reduced motion preferences.
 */
export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  duration = FADE_DURATION,
  className = '',
  viewport = DEFAULT_VIEWPORT,
  ...rest
}) {
  const shouldReduce = useReducedMotion();
  const Component = motion[as] ?? motion.div;

  const hidden = shouldReduce ? { opacity: 0 } : { opacity: 0, y: 16 };
  const show = shouldReduce
    ? { opacity: 1, transition: { duration: 0.2 } }
    : { opacity: 1, y: 0, transition: { duration, delay, ease: EASE } };

  return (
    <Component
      className={className}
      initial={hidden}
      whileInView={show}
      viewport={{ once: true, ...viewport }}
      {...rest}
    >
      {children}
    </Component>
  );
}

/**
 * Reveal a list of children one after another. Children must be wrapped in
 * <RevealItem/>.
 */
export function RevealGroup({
  children,
  className = '',
  stagger = 0.05,
  delayChildren = 0,
  viewport = DEFAULT_VIEWPORT,
  as = 'div',
  ...rest
}) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, ...viewport }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren } } }}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function RevealItem({ children, className = '', as = 'div', ...rest }) {
  const shouldReduce = useReducedMotion();
  const Component = motion[as] ?? motion.div;

  const variants = shouldReduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } }
    : {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: FADE_DURATION, ease: EASE } },
      };

  return (
    <Component className={className} variants={variants} {...rest}>
      {children}
    </Component>
  );
}
