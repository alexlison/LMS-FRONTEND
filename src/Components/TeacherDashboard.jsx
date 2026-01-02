import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import TeacherNavbar from "./TeacherNavbar";
import TeacherSidebar from "./TeacherSidebar";

const TeacherDashboard = () => {

   const [token] = useState(sessionStorage.getItem("token"));

    return (
        <>
            <TeacherNavbar />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12 col-md-3 col-lg-2 p-0">
                        <TeacherSidebar />
                    </div>
                    <div className="col-12 col-md-9 col-lg-10 pt-4">
                        <div className="row justify-content-center mt-4">
                            <div className="col-12 col-md-10 col-lg-10">
                
                                <h4 className="text-center mt-2">Welcome Teacher</h4>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default TeacherDashboard;
