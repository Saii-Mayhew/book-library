import { Link } from "react-router";

function Home() {
  return (
    <>
      <h1>Welcome to the Book Library</h1>
      <Link to="/books">Go to the catalog</Link>
    </>
  );
}

export default Home;