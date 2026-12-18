const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Configuration
const MONGO_URI = "mongodb://127.0.0.1:27017/WomenResourceDB";

const ADMIN_USERNAME = "admin";
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "Admin@123";

// Middleware
app.use(express.json());
app.use(cors());

// Resource Schema
const resourceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        enum: [
            "Women's Rights",
            "Government Schemes",
            "Helplines",
            "Support Organizations"
        ]
    },

    description: {
        type: String,
        required: true,
        minlength: 20
    },

    contactNumber: {
        type: String,
        default: ""
    },

    websiteLink: {
        type: String,
        default: ""
    },

    dateAdded: {
        type: Date,
        default: Date.now
    }
});

const Resource = mongoose.model("Resource", resourceSchema);

// Admin Schema
const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    }
});

const Admin = mongoose.model("Admin", adminSchema);

// Create Default Admin

async function createDefaultAdmin() {
    try {
        console.log("Checking default admin...");

        const existingAdmin = await Admin.findOne({
            username: ADMIN_USERNAME
        });

        if (!existingAdmin) {

            const newAdmin = new Admin({
                username: ADMIN_USERNAME,
                email: ADMIN_EMAIL,
                password: ADMIN_PASSWORD
            });

            await newAdmin.save();

            console.log("Default admin created successfully!");

        } else {

            console.log("Default admin already exists!");
            console.log("Admin username:", existingAdmin.username);

        }

    } catch (error) {
        console.log("Default admin creation error:", error.message);
    }
}


// Validate Website URL
function isValidWebsite(url) {
    if (!url) return true;

    try {
        const parsedUrl = new URL(url);

        return (
            parsedUrl.protocol === "http:" ||
            parsedUrl.protocol === "https:"
        );
    } catch {
        return false;
    }
}

// Home API
app.get("/", (req, res) => {
    res.send("Women Support and Awareness Portal API is running!");
});

// Admin Login
app.post("/admin/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        const admin = await Admin.findOne({ username });

        if (!admin || admin.password !== password) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        res.status(200).json({
            message: "Login successful",
            username: admin.username
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
});

// Admin Logout
app.post("/admin/logout", (req, res) => {
    res.status(200).json({
        message: "Logout successful"
    });
});

// Get All Resources
app.get("/resources", async (req, res) => {
    try {
        const resources = await Resource.find().sort({
            dateAdded: -1
        });

        res.status(200).json(resources);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch resources",
            error: error.message
        });
    }
});

// Get Resource by ID
app.get("/resources/:id", async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json(resource);

    } catch (error) {
        res.status(400).json({
            message: "Invalid resource ID"
        });
    }
});

// Get Resources by Category
app.get("/resources/category/:category", async (req, res) => {
    try {
        const resources = await Resource.find({
            category: req.params.category
        });

        res.status(200).json(resources);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch category resources"
        });
    }
});

// Search Resources by Title
app.get("/resources/search/:title", async (req, res) => {
    try {
        const title = req.params.title.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const resources = await Resource.find({
            title: {
                $regex: title,
                $options: "i"
            }
        });

        res.status(200).json(resources);

    } catch (error) {
        res.status(500).json({
            message: "Search failed",
            error: error.message
        });
    }
});

// Add Resource
app.post("/resources", async (req, res) => {
    try {
        const {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        } = req.body;

        if (
            !title ||
            !category ||
            !description ||
            description.trim().length < 20
        ) {
            return res.status(400).json({
                message: "Enter title, category and description of at least 20 characters"
            });
        }

        if (
            ["Helplines", "Support Organizations"].includes(category) &&
            !contactNumber?.trim()
        ) {
            return res.status(400).json({
                message: "Contact number is required for this category"
            });
        }

        if (!isValidWebsite(websiteLink)) {
            return res.status(400).json({
                message: "Please enter a valid website URL"
            });
        }

        const newResource = new Resource({
            title,
            category,
            description,
            contactNumber,
            websiteLink
        });

        await newResource.save();

        res.status(201).json({
            message: "Resource added successfully",
            resource: newResource
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add resource",
            error: error.message
        });
    }
});

// Update Resource
app.put("/resources/:id", async (req, res) => {
    try {
        const {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        } = req.body;

        if (
            !title ||
            !category ||
            !description ||
            description.trim().length < 20
        ) {
            return res.status(400).json({
                message: "Please provide valid resource details"
            });
        }

        if (
            ["Helplines", "Support Organizations"].includes(category) &&
            !contactNumber?.trim()
        ) {
            return res.status(400).json({
                message: "Contact number is required for this category"
            });
        }

        if (!isValidWebsite(websiteLink)) {
            return res.status(400).json({
                message: "Please enter a valid website URL"
            });
        }

        const updatedResource = await Resource.findByIdAndUpdate(
            req.params.id,
            {
                title,
                category,
                description,
                contactNumber,
                websiteLink
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedResource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource updated successfully",
            resource: updatedResource
        });

    } catch (error) {
        res.status(400).json({
            message: "Unable to update resource",
            error: error.message
        });
    }
});

// Delete Resource
app.delete("/resources/:id", async (req, res) => {
    try {
        const deletedResource = await Resource.findByIdAndDelete(
            req.params.id
        );

        if (!deletedResource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Unable to delete resource",
            error: error.message
        });
    }
});

// MongoDB Connection
mongoose.connect(MONGO_URI)
    .then(async () => {
        console.log("MongoDB connected successfully!");

        await createDefaultAdmin();

        app.listen(PORT, () => {
            console.log(
                `Women Support and Awareness Portal running on http://localhost:${PORT}`
            );
        });
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });