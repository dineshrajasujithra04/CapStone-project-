
import { Link, useParams } from 'react-router-dom';

function UserResources({ resources }) {

    const { category } = useParams();

    const selectedCategory = category || "";

    const filteredResources = selectedCategory
        ? resources.filter(
            resource => resource.category === selectedCategory
        )
        : resources;

    return (

        <div className="resources-page">

            <div className="resources-navigation">

                <Link to="/" className="nav-button">
                    Back to Home
                </Link>

                <Link to="/admin" className="nav-button admin-button">
                    Admin Login
                </Link>

            </div>

            <div className="resources">

                <h1>Women Support Resources</h1>

                <h2>
                    {selectedCategory
                        ? selectedCategory
                        : "All Available Resources"}
                </h2>

                {filteredResources.length === 0 ? (

                    <p>No resources available in this category.</p>

                ) : (

                    filteredResources.map((resource) => (

                        <div className="resource-card" key={resource._id}>

                            <h3>{resource.title}</h3>

                            <p>
                                <strong>Category:</strong> {resource.category}
                            </p>

                            <p>{resource.description}</p>

                            {resource.contactNumber && (
                                <p>
                                    <strong>Contact:</strong> {resource.contactNumber}
                                </p>
                            )}

                            {resource.websiteLink && (
                                <p>
                                    <a
                                        href={resource.websiteLink}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Visit Website
                                    </a>
                                </p>
                            )}

                            <Link
                                to={`/resources/${resource._id}`}
                                className="details-button"
                            >
                                View Details
                            </Link>

                        </div>

                    ))

                )}

                {selectedCategory && (

                    <Link
                        to="/resources"
                        className="all-resources-button"
                    >
                        View All Resources
                    </Link>

                )}

            </div>

        </div>

    );
}

export default UserResources;
