import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h2 style={{ marginRight: "20px" }}>🎬 Movie Info</h2>

      <Link to="/">Home</Link>
      <Link to="/favorites">Favorites</Link>
    </nav>
  );
}