import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <h1 className="logo">Shane A. Yrog-irog</h1>
      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/guestbook">GuestBook</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;