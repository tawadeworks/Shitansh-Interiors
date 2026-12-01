import useInView from '../../hooks/useInView.js';

/**
 * Scroll-reveal wrapper.
 * variant: 'up' (default) | 'fade' | 'down' | 'slide-left' | 'slide-right' | 'scale'
 * index:   position in a staggered group (adds .stagger-item)
 */
export default function Reveal({ as: Tag = 'div', variant = 'up', index, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView();

  const classes = [
    'reveal',
    variant !== 'up' ? `reveal--${variant}` : '',
    index !== undefined ? 'stagger-item' : '',
    inView ? 'is-visible' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const mergedStyle = index !== undefined ? { '--stagger-index': index, ...style } : style;

  return (
    <Tag ref={ref} className={classes} style={mergedStyle} {...rest}>
      {children}
    </Tag>
  );
}
