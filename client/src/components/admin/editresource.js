
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EditResource({ resource, onUpdate }) {

    const [title, setTitle] = useState(resource ? resource.title : "");
    const [category, setCategory] = useState(resource ? resource.category : "");
    const [description, setDescription] = useState(resource ? resource.description : "");
    const [contactNumber, setContactNumber] = useState(resource ? resource.contactNumber : "");
    const [websiteLink, setWebsiteLink] = useState(resource ? resource.websiteLink : "");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const updatedResource = {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        };

        try {
            await onUpdate(resource._id, updatedResource);

            alert("Resource updated successfully!");

            navigate('/admin/dashboard');
        }
        catch (error) {
            console.log("Update error:", error.response?.data || error.message);
            alert(error.response?.data?.message || "Unable to update resource");
        }
    };

    if (!resource) {
        return (
            <div className="edit-resource">
                <h2>No Resource Selected</h2>

                <button onClick={() => navigate('/admin/dashboard')}>
                    Back to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="edit-resource">

            <h1>Edit Resource</h1>

            <form onSubmit={handleSubmit}>

                <label>Title:</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <label>Category:</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Women's Rights">Women's Rights</option>
                    <option value="Government Schemes">Government Schemes</option>
                    <option value="Helplines">Helplines</option>
                    <option value="Support Organizations">Support Organizations</option>
                </select>

                <br /><br />

                <label>Description:</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    minLength="20"
                />

                <br /><br />

                <label>Contact Number:</label>
                <input
                    type="text"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                />

                <br /><br />

                <label>Website Link:</label>
                <input
                    type="text"
                    value={websiteLink}
                    onChange={(e) => setWebsiteLink(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Update Resource
                </button>

            </form>

            <br />

            <button onClick={() => navigate('/admin/dashboard')}>
                Back to Dashboard
            </button>

        </div>
    );
}

export default EditResource;
