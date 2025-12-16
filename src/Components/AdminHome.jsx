import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const AdminHome = () => {

   const [token] = useState(sessionStorage.getItem("token"));

    return (
        <>
            <Navbar />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12 col-md-3 col-lg-2 p-0">
                        <Sidebar />
                    </div>
                    <div className="col-12 col-md-9 col-lg-10 pt-4">
                        <div className="row justify-content-center mt-4">
                            <div className="col-12 col-md-10 col-lg-10">
                
                                <h4 className="text-center mt-2">Welcome Admin</h4>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default AdminHome;
