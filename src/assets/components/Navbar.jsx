export default function Navbar() {
    return (
      <header className="navbar">
        <div className="container navbar-inner">
          <a className="brand" href="#top" aria-label="Pixel Art Studio Home">
            <img src="/logo.png" alt="Pixel Art Studio logo" />
            <span>Pixel Art Studio</span>
          </a>
  
          <nav className="nav-actions" aria-label="Primary">
            <a className="btn ghost" href="#projects">Projects</a>
            <a className="btn primary" href="#contact">Contact</a>
          </nav>
        </div>
      </header>
    );
  }
  