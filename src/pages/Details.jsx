import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Details() {
  const { id } = useParams();
  const [show, setShow] = useState(null);

  useEffect(() => {
    fetch(`https://api.tvmaze.com/shows/${id}`)
      .then((res) => res.json())
      .then((data) => setShow(data));
  }, [id]);

  const addFavorite = () => {
    let favs = JSON.parse(localStorage.getItem("favs")) || [];

    const exists = favs.find((f) => f.id === show.id);

    if (!exists) {
      favs.push(show);
      localStorage.setItem("favs", JSON.stringify(favs));
      window.dispatchEvent(new Event("storage"));
      alert("Added to favorites ❤️");
    }
  };

  if (!show) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h1>{show.name}</h1>

      <img src={show.image?.original} style={{ width: "300px" }} />

      <div dangerouslySetInnerHTML={{ __html: show.summary }} />

      <button onClick={addFavorite}>
        ❤️ Add to Favorites
      </button>
    </div>
  );
}