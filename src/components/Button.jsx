import styles from './Button.module.css'

/**
 * Pill button/link. Renders an <a> by default (most CTAs link somewhere).
 * variant: 'primary' | 'ghost' | 'solid'
 */
export default function Button({
  as: Tag = 'a',
  variant = 'primary',
  className = '',
  children,
  ...rest
}) {
  return (
    <Tag className={`${styles.btn} ${styles[variant]}${className ? ` ${className}` : ''}`} {...rest}>
      {children}
    </Tag>
  )
}
