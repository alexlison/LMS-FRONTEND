import React, { useEffect, useState } from 'react'
import HomeNavbar from './HomeNavbar'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const ViewAllBooks = () => {

    const navigate = useNavigate()
    const token = sessionStorage.getItem("token")

    console.log("token->",token)

    const [output, changeOutput] = useState([])

    const fetchData = () => {

        axios.post("http://localhost:4000/viewAllBooks", {}, { headers: { token, 'Content-Type': 'application/json' } }).then(

            (response) => {

                if (response.data.Status === 'InvalidAuthentication') {
                    alert('Invalid Authentication')
                    navigate('/')

                } else if (response.data.Status === 'Error') {
                    alert('Error Fetching Book data')
                } else {

                    changeOutput(response.data.data)
                }

            }

        ).catch((err) => {

            console.log("Error ->", err)

        })
    }

    useEffect(() => {
        fetchData()

    }, [])


    return (
        <div>
            <HomeNavbar />
            <div className="container mt-5">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xxl-12">
                        <div className="row g-3">
                            {output.map((value, index) => {

                                return (
                                    <div className="col col-12 col-sm-12 col-md-6 col-lg-4 col-xl-3 col-xxl-3">
                                        <div class="card d-flex h-100 border">
                                            <img src={`http://localhost:4000/${value.image}`}
                                                className="card-img-top shadow p-3"
                                                alt={value.title}
                                                style={{
                                                    height: "270px",
                                                    objectFit: "cover"
                                                }} />
                                            <ul class="list-group list-group-flush">
                                                <li class="list-group-item"><h6 className="card-title">{value.title}</h6></li>
                                                <li class="list-group-item">Author : {value.author}</li>


                                            </ul>
                                        </div>
                                    </div>)
                            })}


                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewAllBooks