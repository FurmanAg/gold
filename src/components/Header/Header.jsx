import './Header.css';

const NAV_LINKS = ['HOME', 'SERVICES', 'PORTFOLIO', 'ABOUT', 'CONTACT'];

const Header = () => {
  return (
    <header className="header">
      <h1 className="logo">Golden</h1>
      <nav>
        <ul className="nav-list">
          {NAV_LINKS.map(link => (
            <li key={link}>
              <a href="#" className="nav-link">{link}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
