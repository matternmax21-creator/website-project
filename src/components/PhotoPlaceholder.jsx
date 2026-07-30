export default function PhotoPlaceholder({ label, shape = 'rect', initial }) {
  if (shape === 'circle' && initial) {
    return (
      <div className="avatar-initial" role="img" aria-label={label || 'portrait placeholder'}>
        {initial}
      </div>
    );
  }

  return (
    <div className={`photo-placeholder${shape === 'circle' ? ' is-circle' : ''}`} role="img" aria-label={label || 'photo placeholder'}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" strokeLinejoin="round" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
      {label ? <span>{label}</span> : null}
    </div>
  );
}
