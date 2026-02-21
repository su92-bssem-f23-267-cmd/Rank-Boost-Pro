import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

function NotFoundPage() {
    const navigate = useNavigate()

    useEffect(() => {
        document.title = '404 – Page Not Found | Rank Boost Pro'
    }, [])

    return (
        <div className="notfound-page">
            <div className="notfound-content">
                <div className="notfound-code">404</div>
                <h2>Page Not Found</h2>
                <p>
                    Oops! The plan or page you were looking for doesn't exist.
                    It may have been removed or the link might be incorrect.
                </p>
                <div className="notfound-actions">
                    <Link to="/" className="btn btn-primary">
                        🏠 Back to Home
                    </Link>
                    <button className="btn btn-outline" onClick={() => navigate(-1)}>
                        ← Go Back
                    </button>
                </div>
            </div>
        </div>
    )
}

export default NotFoundPage
