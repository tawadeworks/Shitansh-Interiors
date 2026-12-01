/** Selectable pill used for project filters, scope tabs and area presets. */
export default function TogglePill({ active, onClick, size = 'md', caps = false, children, ...rest }) {
  const classes = ['pill', `pill--${size}`, caps ? 'pill--caps' : '', active ? 'is-active' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={classes} onClick={onClick} aria-pressed={active} {...rest}>
      {children}
    </button>
  );
}
