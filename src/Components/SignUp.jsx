import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const SignUp = () => {

  const navigate = useNavigate()
  const [token] = useState(sessionStorage.getItem("token"));

  console.log("token-->",token)
  const [input,changeInput] = useState(
    {   
      name: "",
      rollNo: "",
      email: "",
      course: "",
      department: "",
      password: "",
      role: "student"
    });

    const inputHandler = (event) => {

        changeInput({...input,[event.target.name]:event.target.value})
    }

    const readValues = () => {

        console.log(input)
       
        if(input.name.trim() === '' ||input.rollNo.trim() === '' || input.email.trim() === '' ||
         input.course.trim() === '' ||input.department.trim() === '' ||
         input.password.trim() === '' )
         {
            alert("Please Fill All Fields")
            return;

         }


        axios.post("http://localhost:4000/addStudent",input,{headers : {token : token, 'Content-Type' : 'application/json'}}).then(
            (response) => {
                if (response.data.Status === 'EmailAlreadyExists') {
                    alert('Email Id Already Exists !')
                    
                } else if(response.data.Status === 'Success')
                {
                    alert("Student Added Successfully")
                    navigate('/adminHome')
                }else if(response.data.Status === 'Error'){
                    alert('Error in Adding Student Data !')
                    changeInput({   name: "",rollNo: "",email: "",course: "",department: "",password: ""})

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
        if(!token)
        {
            alert("Please login again");
            return;
        }
          },[])


  return (
    <div>
        <div className="container border shadow white p-5 mt-4" style={{width : "800px"}}>
            <div className="row">
                <div className="h4 mt-3 pb-4 text-center fw-bold">Add Student</div>
                <div className="col">
                    <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                        <div className="row g-3">
                            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">Student Name : </label>
                                <input type="text" className="form-control" name='name' value={input.name} onChange={inputHandler} />

                            </div>
                            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">Roll No : </label>
                                <input type="text" className="form-control" name='rollNo' value={input.rollNo} onChange={inputHandler} />
                            </div>
                            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">Email Id : </label>
                                <input type="text" className="form-control" name='email' value={input.email} onChange={inputHandler} />
                            </div>
                            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">Course : </label>
                                   <select name="course" id="" className="form-select" value={input.course} onChange={inputHandler}>
                                    <option value="" disabled>Select Course</option>
                                    <option value="Computer Applications">MCA</option>
                                    <option value="B-TECH CS">B-TECH CS</option>
                                    <option value="B-TECH MECHANICAL">B-TECH MECHANICAL</option>
                                    <option value="B-TECH EEE">B-TECH EEE</option>
                                    <option value="B-TECH CIVIL">B-TECH CIVIL</option>
                                    <option value="B-TECH ECE">B-TECH ECE</option>
                                </select>
                            </div>
                            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">Department : </label>
                                <select name="department" id="" className="form-select" value={input.department} onChange={inputHandler}>
                                    <option value="" disabled>Select Department</option>
                                    <option value="Computer Applications">Computer Applications</option>
                                    <option value="Computer Science">Computer Science</option>
                                    <option value="Mechanical">Mechanical</option>
                                    <option value="Electrical">Electrical</option>
                                    <option value="Civil">Civil</option>
                                    <option value="Electronics">Electronics</option>
                                </select>

                            </div>
                            <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">Password :</label>
                                <input type="password" name="password" id="" className="form-control" value={input.password} onChange={inputHandler} />
                            </div>
                            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 text-center">
                                <button className="btn btn-success m-3 w-100" onClick={readValues}>Add Student</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SignUp