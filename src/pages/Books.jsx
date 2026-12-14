import { Link, Outlet, useSearchParams } from "react-router";
import BookCard from "../components/BookCard";
import { books } from "../data/books";

function Books() {
  const [searchParams] = useSearchParams();
  const genre = searchParams.get("genre");

  return (
    <>
      <h1>Book Catalog</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/books">All books</Link>
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
      </nav>

      {genre && <p>Selected genre: {genre}</p>}

      <Outlet />

      <div className="grid">
        {books.map((book) => (
          <BookCard key={book.bookId} {...book} />
        ))}
      </div>
    </>
  );
}

export default Books;