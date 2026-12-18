import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './components/user/home';
import UserResources from './components/user/userresources';
import ResourceDetails from './components/user/resourcedetails';

import AdminLogin from './components/admin/adminlogin';
import AdminDashboard from './components/admin/admindashboard';
import AddResource from './components/admin/addresource';
import EditResource from './components/admin/editresource';

import { useState, useEffect } from "react";

import {
    checkStatus,
    addResourceToDB,
    fetchAllResources,
    updateResourceInDB,
    deleteResourceFromDB,
    LoginAdmin,
    LogoutAdmin
} from './service/apiService';

function App() {

    const [resources, setResources] = useState([]);
    const [selectedResource, setSelectedResource] = useState(null);
    const [adminLoggedIn, setAdminLoggedIn] = useState(false);

    useEffect(() => {
        checkStatus();
        doLoadResources();
    }, []);

    async function doLoadResources() {
        try {
            const allResources = await fetchAllResources();

            if (allResources && allResources.data) {
                setResources(allResources.data);
            }
        } catch (error) {
            console.log("Unable to load resources:", error.message);
        }
    }

    async function addResource(resource) {
        const result = await addResourceToDB(resource);
        await doLoadResources();
        return result;
    }

    async function updateResource(id, resource) {
        const result = await updateResourceInDB(id, resource);
        await doLoadResources();
        setSelectedResource(null);
        return result;
    }

    async function deleteResource(id) {
        const result = await deleteResourceFromDB(id);
        await doLoadResources();
        return result;
    }

    async function adminLogin(credentials) {
        const result = await LoginAdmin(credentials);

        if (result.data.message === "Login successful") {
            setAdminLoggedIn(true);
        }

        return result;
    }

    async function adminLogout() {
        await LogoutAdmin();
        setAdminLoggedIn(false);
        setSelectedResource(null);
    }

    return (
        <div className="App">

            <BrowserRouter>

                <Routes>

                    {/* USER MODULE */}

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/resources"
                        element={
                            <UserResources resources={resources} />
                        }
                    />

                    <Route
                        path="/resources/category/:category"
                        element={
                            <UserResources resources={resources} />
                        }
                    />

                    <Route
                        path="/resources/:id"
                        element={<ResourceDetails />}
                    />

                    {/* ADMIN LOGIN */}

                    <Route
                        path="/admin"
                        element={
                            <AdminLogin adminLogin={adminLogin} />
                        }
                    />

                    {/* ADMIN DASHBOARD */}

                    <Route
    path="/admin/dashboard"
    element={
        adminLoggedIn ? (
            <AdminDashboard
                resources={resources}
                deleteResource={deleteResource}
                setSelectedResource={setSelectedResource}
                adminLogout={adminLogout}
            />
        ) : (
            <AdminLogin onLogin={adminLogin} />
        )
    }
/>

                    {/* ADD RESOURCE */}

                    <Route
                        path="/admin/addresource"
                        element={
                            adminLoggedIn ? (
                                <AddResource
                                    onAdd={addResource}
                                />
                            ) : (
                                <AdminLogin adminLogin={adminLogin} />
                            )
                        }
                    />

                    {/* EDIT RESOURCE */}

                    <Route
                        path="/admin/editresource"
                        element={
                            adminLoggedIn ? (
                                <EditResource
                                    resource={selectedResource}
                                    onUpdate={updateResource}
                                />
                            ) : (
                                <AdminLogin adminLogin={adminLogin} />
                            )
                        }
                    />

                </Routes>

            </BrowserRouter>

        </div>
    );
}

export default App;
