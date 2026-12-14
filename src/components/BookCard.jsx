import { Link } from "react-router";

function BookCard({ bookId, title, author, genre, availability, url }) {
  return (
    <article className="card" id={bookId}>
      <h3>{title}</h3>
      <p>Author: {author}</p>
      <p>Genre: {genre}</p>
      <p>Availability: {availability}</p>
      <Link to={url}>View book</Link>
    </article>
  );
}

export default BookCard;