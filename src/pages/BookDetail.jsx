import { useParams } from "react-router";

function BookDetail() {
  const { id } = useParams();
  return <h2>Book ID: {id}</h2>;
}

export default BookDetail;