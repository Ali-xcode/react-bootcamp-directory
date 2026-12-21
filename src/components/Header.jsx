function Header({ studentCount }) {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Bootcamp Directory home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M4.5 8.25 12 4l7.5 4.25L12 12.5 4.5 8.25Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M7.5 10v4.25c2.75 2 6.25 2 9 0V10M19.5 8.5v5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="brand-copy">
          <span className="brand-title">Bootcamp Directory</span>
          <span className="brand-subtitle">A community of future builders</span>
        </span>
      </a>
      <div className="header-note">
        <span>{studentCount} learners in the community</span>
      </div>
    </header>
  );
}

export default Header;
