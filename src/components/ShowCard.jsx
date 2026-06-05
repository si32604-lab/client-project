import { Link } from "react-router-dom";

function ShowCard({ show }) {
  return (
    <div className="card">
      <img
        src={show.image?.medium}
        alt={show.name}
      />

      <h3>{show.name}</h3>

      <Link to={`/details/${show.id}`}>
        View Details
      </Link>
    </div>
  );
}

export default ShowCard;