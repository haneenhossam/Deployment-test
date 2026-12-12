import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container page">
      <div className="empty">
        <span className="eyebrow">404</span>
        <h3>This drawing never made it out of the sketchbook.</h3>
        <p>The page you are looking for does not exist.</p>
        <Link to="/designs" className="btn btn-dark">Back to the archive</Link>
      </div>
    </div>
  )
}
