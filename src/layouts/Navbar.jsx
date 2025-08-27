
import './Navbar.css';
const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li>
          <a href="/AddRecipe" className="nav-button">
            Home
          </a>
        </li>
        <li>
          <a href="/RecipeList" className="nav-button">About</a>
        </li>
        <li>
          <a href="/RecipeList" className="nav-button">Services</a>
        </li>
        <li>
          <a href="/RecipeList" className="nav-button">Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
