import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AssignBooks = () => {

    const navigate = useNavigate()

    const [token] = useState(sessionStorage.getItem('token'))

    const [output, changeOutput] = useState([])

    const fetchData = () => {

        axios.post("http://localhost:4000/viewBooks", {}, { headers: { token, 'Content-Type': 'application/json' } }).then(
            (response) => {
                if (response.data.Status === 'InvalidAuthentication') {
                    alert('invalid Authentication')

                } else if (response.data.Status === 'Error') {
                    alert('Error Fetching Book Data')

                } else if (response.data.Status === 'Unauthorized') {

                    alert('Access Denied only Admin Can Access this Page !')
                    return;
                } else {

                    changeOutput(response.data.data)
                }
            }
        ).catch(
            (err) => {
                console.log("error", err);
            }
        )
    }

    const returnBook = (bookId) => {

        axios.post("http://localhost:4000/returnBook",
            { bookId },
            { headers: { token, "Content-Type": "application/json" } }).then(
                (response) => {

                    if (response.data.Status === 'InvalidAuthentication') {
                        alert('Invalid Authentication')
                        navigate('/')

                    } else if (response.data.Status === 'Success') {

                        alert('Returned Successfully')
                        fetchData()
                      
                        
                    } else {

                        alert('Error in Returning Book')
                    }
                }
            )


    }


    useEffect(() => {
        if (!token) {
            alert("Please login again");
            return;
        }
        fetchData()
    }, []);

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
                                    <h4 className="pb-0 mx-auto">Assign Book To Students</h4>
                                    <button
                                        type="button"
                                        className="btn btn-success" >
                                        <Link to="/addBook" className="text-light text-decoration-none">+ Add Book</Link>
                                    </button>
                                </div>
                                <table className="table table-striped table-hover">
                                    <thead className="table-dark">

                                        <tr>
                                            <th>Image</th>
                                            <th>Title</th>
                                            <th>Author</th>
                                            <th>isIssued</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {output.map((value, index) => {

                                            return (
                                                <tr>
                                                    <td>
                                                        <img src={`http://localhost:4000/${value.image}`} alt="book"
                                                            width="60"
                                                            height="80"
                                                            style={{ objectFit: "cover" }} />
                                                    </td>
                                                    <td>{value.title}</td>
                                                    <td>{value.author}</td>
                                                    <td> {value.isIssued ? (<span className="text-danger fw-bold"> <i className="bi bi-x-circle-fill me-1"></i> Assigned</span>) : (<span className="text-success fw-bold"> <i className="bi bi-check-circle-fill me-1"></i> Not Assigned</span>)}</td>
                                                    <td>
                                                        {value.isIssued ? (<button
                                                            className="btn btn-outline-info text-dark border-1"
                                                            onClick={() =>  returnBook(value._id)}
                                                        >
                                                            Returned
                                                        </button>
                                                        ) :
                                                            (<button className="btn btn btn-outline-warning text-dark border-1 border-warning">
                                                                <Link to={`/bookAssign/${value._id}`} className="text-dark text-decoration-none">Assign</Link>
                                                            </button>)}
                                                    </td>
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

export default AssignBooks;
