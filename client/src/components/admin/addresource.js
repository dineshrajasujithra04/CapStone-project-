
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function AddResource({ addResource }) {

    // Create State Variables
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");

    // Create Navigation
    const navigate = useNavigate();

    // ADD RESOURCE
    const handleSubmit = async (e) => {
        e.preventDefault();

        const newResource = {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        };

        try {
            await addResource(newResource);
            navigate('/admin/dashboard');
        }
        catch (error) {
            console.log(error);
            alert("Unable to add resource");
        }
    };

    return (
        <div className="add-resource">

            <h1>Add New Resource</h1>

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
                    Add Resource
                </button>

            </form>

            <br />

            <button onClick={() => navigate('/admin/dashboard')}>
                Back to Dashboard
            </button>

        </div>
    );
}

export default AddResource;
