import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const AddTeacher = () => {

    const navigate = useNavigate()
    const [token] = useState(sessionStorage.getItem("token"))
    const [input,changeInput] = useState(
        {
            name:"",
            email : "",
            subject : "",
            department: "",
            password:""
        }
    )

    const inputHandler = (event) => {
        
        changeInput({...input,[event.target.name]: event.target.value})
    }

    const readValues = () => {

        console.log(input)
        
        axios.post("http://localhost:4000/addTeacher",input,{headers : {token : token, 'Content-Type' : 'application/json'}}).then(
            (response) => {
                if (response.data.Status === 'EmailAlreadyExists') {
                    alert('Email Id Already Exists !')
                    
                } else if(response.data.Status === 'Success')
                {
                    alert("Teacher Added Successfully")
                    navigate('/adminHome')
                }else if(response.data.Status === 'Error'){
                    alert('Error in Adding Teacher Data !')

                }else if(response.data.Status === 'Unauthorized'){

                   alert('Access Denied only Admin Can Access this Page !')
                   navigate('/')
                }
            }
            
        ).catch(
            (err) => {
                console.log("Error->",err);
            }
        )
    }

    useEffect(() => {
    if (!token) {
        alert("Login expired. Please login again.");
        navigate("/");
    }
}, []);


    return (
        <>
            <Navbar />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12 col-md-3 col-lg-2 p-0">
                        <Sidebar />
                    </div>
                 <div className="container shadow bg-light mt-5 p-4" style={{maxWidth:'450px'}}>
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12-xxl-12">
                    <div className="row">
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Teacher Name:</label>
                            <input type="text" className="form-control" name= 'name' value={input.name} onChange={inputHandler}/>
                        </div>
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Email:</label>
                            <input type="text" className="form-control" name= 'email' value={input.email} onChange={inputHandler} />
                        </div>
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Subject:</label>
                            <input type="text" className="form-control" name= 'subject' value={input.subject} onChange={inputHandler} />
                        </div>
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Department:</label>
                            <input type="text" className="form-control"  name= 'department' value={input.department} onChange={inputHandler}/>
                        </div>
                         <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Password:</label>
                            <input type="password" className="form-control"  name= 'password' value={input.password} onChange={inputHandler}/>
                        </div>
                            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 text-center">

                                <button className="btn btn-success mt-3" onClick={readValues}>Add Teacher</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

                </div>
            </div>
        </>
    );
};

export default AddTeacher;
 
 
 
 