
import { Link } from 'react-router-dom';

function Home() {

    const categories = [
        {
            title: "Women's Rights",
            description: "Learn about women's rights, equality and legal protection."
        },
        {
            title: "Government Schemes",
            description: "Explore government benefits and welfare schemes."
        },
        {
            title: "Helplines",
            description: "Find important emergency helpline numbers and assistance."
        },
        {
            title: "Support Organizations",
            description: "Connect with organizations offering guidance and support."
        }
    ];

    return (
        <div className="home-wrapper">

            <div className="home-navigation">
                <Link to="/" className="nav-button">Home</Link>
                <Link to="/admin" className="nav-button admin-button">
                    Admin Login
                </Link>
            </div>

            <section className="welcome-section">

                <h1>Women Support and Awareness Portal</h1>

                <h2>Welcome!</h2>

                <p>
                    Welcome to the Women Support and Awareness Portal.
                    This platform provides useful information about women's
                    rights, government schemes, helplines and support
                    organizations.
                </p>

                <p>
                    Explore the categories below to find the information
                    and support you need.
                </p>

                <Link to="/resources" className="explore-button">
                    View All Resources
                </Link>

            </section>

            <section className="categories-section">

                <h2>Explore Resource Categories</h2>

                <p>Select a category to view its related resources.</p>

                <div className="category-grid">

                    {categories.map((category, index) => (

                        <Link
                            to={`/resources/category/${encodeURIComponent(category.title)}`}
                            className="category-card"
                            key={index}
                        >

                            <h3>{category.title}</h3>

                            <p>{category.description}</p>

                            <span>View Resources →</span>

                        </Link>

                    ))}

                </div>

            </section>

        </div>
    );
}

export default Home;
