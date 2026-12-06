import cn from '../../lib/cn';

/**
 * Shared section shell: clean centered single-column layout with vertical
 * rhythm and a subtle top border separating sections.
 */
export default function Section({
  id,
  children,
  className = '',
  innerClassName = '',
  as: Component = 'section',
}) {
  return (
    <Component id={id} className={cn('w-full border-t border-line', className)}>
      <div className={cn('mx-auto max-w-4xl px-6 py-16 md:py-20', innerClassName)}>{children}</div>
    </Component>
  );
}
