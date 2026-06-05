import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Favorites() {
  const [favs, setFavs] = useState([]);

  const load = () => {
    setFavs(JSON.parse(localStorage.getItem("favs")) || []);
  };

  useEffect(() => {
    load();

    window.addEventListener("storage", load);

    return () => window.removeEventListener("storage", load);
  }, []);

  return (
    <div className="container">
      <h1>Favorites ❤️</h1>

      <div className="grid">
        {favs.length === 0 ? (
          <p>No favorites yet.</p>
        ) : (
          favs.map((show) => (
            <Link key={show.id} to={`/details/${show.id}`} className="card">
              <img src={show.image?.medium} />
              <h4>{show.name}</h4>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}