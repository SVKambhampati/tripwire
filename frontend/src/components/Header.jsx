function Header({ live }) {
  return (
    <header className="header">
      <span className="logo">Tripwire</span>
      <span className={`mode mode--${live ? 'live' : 'demo'}`}>
        <span className="mode-dot" />
        {live ? 'Live · Azure Functions API' : 'Replay · held-out benchmark scenario'}
      </span>
      <a className="header-link" href="https://github.com/SVKambhampati/tripwire">
        Source
      </a>
    </header>
  );
}

export default Header;
