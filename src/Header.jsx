import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <div className="text-end bg-warning-subtle py-2">
      <Link className="btn btn-dark px-2" to="/">Home</Link>
      <Link className="btn btn-dark px-2 mx-4" to="/iti">Itinerary</Link>
      <Link className="btn btn-dark px-2 mx-4" to="/todo">To-do List</Link>
      <Link className="btn btn-dark px-2 mx-4" to="/budget">Budget</Link>
      <Link className="btn btn-dark px-2 mx-4" to="/weather">Weather</Link>
      <Link className="btn btn-dark px-2 mx-4" to="/maps">Maps</Link>
      <Link className="btn btn-dark px-2 mx-4" to="/story">Stories</Link>
      <Link className="btn btn-dark px-2 mx-4" to="/Videos">Videos</Link>
    </div>
  );
}
