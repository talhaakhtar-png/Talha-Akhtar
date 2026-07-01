import { useReveal } from '../hooks/useReveal'

/**
 * Wraps children in a scroll-revealed element.
 * Polymorphic via the `as` prop (defaults to <div>).
 * `delay` (ms) staggers grouped reveals.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const [ref, visible] = useReveal()

  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
