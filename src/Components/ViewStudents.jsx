import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const ViewStudents = () => {

    const navigate = useNavigate()
   const [token] = useState(sessionStorage.getItem("token"));

   console.log('token-->',token)
   const [output,changeOutput] = useState([])

   const fetchData = () =>{
    axios.post("http://localhost:4000/viewStudents",
        {},
        {headers : {token : token, 'Content-Type' : 'application/json'}}
        ).then((response) => {

            if(response.data.Status === 'InvalidAuthentication')
            {
                alert('invalid Authentication')
            }else if(response.data.Status === 'Error')
            {
                alert('Error Fetching Students Data')

            }else if(response.data.Status === 'Unauthorized')
            {
                alert('Access Denied only Admin Can Access this Page !')
                return;
            }
            else{
                changeOutput(response.data.data)
            }
        }).catch((err) => {
            console.log("error", err);
        })
   }

   useEffect(() => { 
    if(!token)
    {
        alert("Please login again");
        navigate("/")
        return;
    }
     fetchData() },[])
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
                                <div className="d-flex justify-content-center justify-content-between align-items-center mb-3">
                                    <h4 className="pb-0 mx-auto">Students List</h4>
                                    <button
                                        type="button"
                                        className="btn btn-success" >
                                          <Link to="/addStudent" className="text-light text-decoration-none">+ Add Student</Link>  
                                    </button>
                                </div>
                                <table className="table table-striped table-hover">
                                    <thead className="table-dark">

                                        <tr>
                                            <th>Sl.No</th>
                                            <th>Roll No</th>
                                            <th>Student Name</th>
                                            <th>Course</th>
                                            <th>Department</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {output.map((value,index) => {

                                            return(
                                            <tr>
                                            <td>{index + 1}</td>
                                            <td>{value.rollNo}</td>
                                            <td>{value.name}</td>
                                            <td>{value.course}</td>
                                            <td>{value.department}</td>
                                        </tr>
                                            )
                                        })}
                                    
                                     
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default ViewStudents;
