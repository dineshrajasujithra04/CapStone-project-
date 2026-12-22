const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Configuration
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/WomenResourceDB";

const ADMIN_USERNAME = "admin";
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "Admin@123";

// Middleware
app.use(express.json());
app.use(cors());

// Handle malformed JSON request bodies
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "Invalid JSON request body" });
    }
    return next(err);
});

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

function isValidObjectId(id) {
    return mongoose.Types.ObjectId.isValid(id);
}

function handleServerError(res, error, fallbackMessage) {
    console.error(fallbackMessage, error);

    if (error.name === "CastError") {
        return res.status(400).json({ message: "Invalid resource ID" });
    }

    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: "Invalid resource data",
            error: error.message
        });
    }

    return res.status(500).json({
        message: fallbackMessage,
        error: error.message
    });
}

// Home API
app.get("/", (req, res) => {
    res.send("Women Support and Awareness Portal API is running!");
});

// Admin Login
app.post("/admin/login", async (req, res) => {
    try {
        const { username, password } = req.body || {};

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password are required"
            });
        }

        const admin = await Admin.findOne({ username: String(username).trim() });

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
        return handleServerError(res, error, "Login failed");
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
        return handleServerError(res, error, "Unable to fetch resources");
    }
});

// Get Resource by ID
app.get("/resources/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: "Invalid resource ID" });
        }

        const resource = await Resource.findById(id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json(resource);

    } catch (error) {
        return handleServerError(res, error, "Unable to fetch resource");
    }
});

// Get Resources by Category
app.get("/resources/category/:category", async (req, res) => {
    try {
        const category = decodeURIComponent(req.params.category || "").trim();
        const allowedCategories = [
            "Women's Rights",
            "Government Schemes",
            "Helplines",
            "Support Organizations"
        ];

        if (!allowedCategories.includes(category)) {
            return res.status(400).json({ message: "Invalid category" });
        }

        const resources = await Resource.find({ category }).sort({ dateAdded: -1 });

        res.status(200).json(resources);

    } catch (error) {
        return handleServerError(res, error, "Unable to fetch category resources");
    }
});

// Search Resources by Title
app.get("/resources/search/:title", async (req, res) => {
    try {
        const rawTitle = decodeURIComponent(req.params.title || "").trim();

        if (!rawTitle) {
            return res.status(400).json({ message: "Search title is required" });
        }

        const title = rawTitle.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const resources = await Resource.find({
            title: {
                $regex: title,
                $options: "i"
            }
        }).sort({ dateAdded: -1 });

        res.status(200).json(resources);

    } catch (error) {
        return handleServerError(res, error, "Search failed");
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
        } = req.body || {};

        if (
            !title?.trim() ||
            !category?.trim() ||
            !description?.trim() ||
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
            title: title.trim(),
            category: category.trim(),
            description: description.trim(),
            contactNumber: contactNumber?.trim() || "",
            websiteLink: websiteLink?.trim() || ""
        });

        await newResource.save();

        res.status(201).json({
            message: "Resource added successfully",
            resource: newResource
        });

    } catch (error) {
        return handleServerError(res, error, "Unable to add resource");
    }
});

// Update Resource
app.put("/resources/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: "Invalid resource ID" });
        }

        const {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        } = req.body || {};

        if (
            !title?.trim() ||
            !category?.trim() ||
            !description?.trim() ||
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
            id,
            {
                title: title.trim(),
                category: category.trim(),
                description: description.trim(),
                contactNumber: contactNumber?.trim() || "",
                websiteLink: websiteLink?.trim() || ""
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
        return handleServerError(res, error, "Unable to update resource");
    }
});

// Delete Resource
app.delete("/resources/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: "Invalid resource ID" });
        }

        const deletedResource = await Resource.findByIdAndDelete(id);

        if (!deletedResource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource deleted successfully"
        });

    } catch (error) {
        return handleServerError(res, error, "Unable to delete resource");
    }
});

// Catch-all for unknown routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Global error handler (fallback)
app.use((err, req, res, next) => {
    console.error("Unhandled server error:", err);
    if (res.headersSent) {
        return next(err);
    }
    return res.status(500).json({ message: "Internal server error" });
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
        console.error("MongoDB connection error:", error);
        process.exit(1);
    });

// Handle unexpected runtime errors
process.on("unhandledRejection", (reason) => {
    console.error("Unhandled promise rejection:", reason);
});

process.on("uncaughtException", (error) => {
    console.error("Uncaught exception:", error);
    process.exit(1);
});