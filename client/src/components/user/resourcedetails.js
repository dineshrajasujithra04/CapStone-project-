
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchResourceById } from '../../service/apiService';

function ResourceDetails() {

    // Create State Variables
    const [resource, setResource] = useState(null);

    // Get Resource ID from URL
    const { id } = useParams();

    // Load Resource Details
    useEffect(() => {
        doLoadResource();
    }, [id]);

    // Get Resource By ID
    const doLoadResource = async () => {
        try {
            const result = await fetchResourceById(id);
            console.log(result.data);
            setResource(result.data);
        }
        catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="resource-details">

            <h1>Resource Details</h1>

            <Link to="/resources">
                Back to Resources
            </Link>

            {resource ? (

                <div>

                    <h2>{resource.title}</h2>

                    <p>
                        Category: {resource.category}
                    </p>

                    <p>
                        Description: {resource.description}
                    </p>

                    <p>
                        Contact Number: {resource.contactNumber}
                    </p>

                    <p>
                        Website:
                        <a href={resource.websiteLink} target="_blank" rel="noreferrer">
                            Visit Website
                        </a>
                    </p>

                    <p>
                        Date Added: {new Date(resource.dateAdded).toLocaleDateString()}
                    </p>

                </div>

            ) : (

                <p>Loading resource details...</p>

            )}

        </div>
    );
}

export default ResourceDetails;
