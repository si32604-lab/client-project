import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [shows, setShows] = useState([]);

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => res.json())
      .then((data) => setShows(data.slice(0, 12)));
  }, []);

  return (
    <div className="container">
      <h1>Popular Movies / Series</h1>

      <div className="grid">
        {shows.map((show) => (
          <Link key={show.id} to={`/details/${show.id}`} className="card">
            <img src={show.image?.medium} alt={show.name} />
            <h4>{show.name}</h4>
          </Link>
        ))}
      </div>
    </div>
  );
}