import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const navigate = useNavigate()

    const [input, changeInput] = useState({
        email: "",
        password: ""
    });

    const inputHandler = (event) => {

        changeInput({ ...input, [event.target.name]: event.target.value })
    }

    const readValues = () => {
        if (input.email.trim() === '' || input.password.trim() === '') {
            alert("Please Fill All Fields")
            return;
        }
        if (!input.email.includes("@") || !input.email.includes(".")) {
            alert("Invalid email");
            return;
        }

        axios.post("http://localhost:4000/login", input).then(
            (response) => {
                if (response.data.Status === 'EmailNotFound') {
                    alert('Email Id Not Registered !')

                } else if (response.data.Status === 'IncorrectPassword') {

                    alert('Incorrect Password !')
                } else if (response.data.Status === 'TokenCreationError') {
                    alert('Something Went Wrong ,try again !')
                    console.log('Token Creation Error')
                } else if (response.data.Status === 'Success') {

                    sessionStorage.setItem('token', response.data.token)
                    sessionStorage.setItem('userId',response.data.userId)

                    if (response.data.role === "admin") {
                        navigate("/adminHome");
                    } else if (response.data.role === "teacher") {
                        navigate("/teacherHome");
                    }else{
                        navigate("/home")
                    }


                }

            }
        ).catch(
            (err) => {
                console.log('Error -->', err);
            }
        )

    }
    return (
        <div>
            <div className="container mt-5 p-5 bg-light shadow border rounded" style={{ maxWidth: '400px' }}>
                <div className="row">
                    <h4 className="m-3 fw-bold text-center pb-4">Login</h4>
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl">
                        <div className="row g-3">
                            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                                <label htmlFor="" className="form-label">Username: </label>
                                <input type="text" className="form-control" name='email' value={input.email} onChange={inputHandler} />
                            </div>
                            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                                <label htmlFor="" className="form-label">Password: </label>
                                <input type="password" name="password" id="" className="form-control" value={input.password} onChange={inputHandler} />
                            </div>
                            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 text-center">
                                <button className="btn btn-success mt-2 text-center w-100" onClick={readValues}>Login</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login