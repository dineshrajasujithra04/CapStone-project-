
import { Link, useNavigate } from 'react-router-dom';
function AdminDashboard({
    resources,
    deleteResource,
    setSelectedResource,
    adminLogout
}) {

    // Create Navigation
    const navigate = useNavigate();

    // EDIT RESOURCE
    const editResource = (resource) => {
        setSelectedResource(resource);
        navigate('/admin/editresource');
    };

    // ADMIN LOGOUT
    const handleLogout = async () => {
        await adminLogout();
        navigate('/admin');
    };

    return (
        <div className="admin-dashboard">

            <h1>Admin Dashboard</h1>

            <h2>Manage Women Support Resources</h2>

            <Link to="/admin/addresource">
                Add New Resource
            </Link>

            <br /><br />

            <table border="1">

                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {resources.map((resource) => (

                        <tr key={resource._id}>

                            <td>{resource.title}</td>

                            <td>{resource.category}</td>

                            <td>{resource.description}</td>

                            <td>

                                <button
                                    onClick={() => editResource(resource)}
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteResource(resource._id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <br />

            <button onClick={handleLogout}>
                Logout
            </button>

        </div>
    );
}

export default AdminDashboard;
