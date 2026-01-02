import React, { useEffect, useState } from 'react'
import HomeNavbar from './HomeNavbar'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const MyBooks = () => {

    const navigate = useNavigate()
    const [token] = useState(sessionStorage.getItem("token"))

    const [userId] = useState(sessionStorage.getItem('userId'))

    const [output, changeOutput] = useState([])

    const fetchData = () => {

        axios.post("http://localhost:4000/mybooks", {studentId:userId}, { headers: { token, 'Content-Type': 'application/json' } }).then(
            (response) => {

                if (response.data.Status === 'InvalidAuthentication') {
                    alert('Invalid Authentication')
                    navigate('/')

                } else if (response.data.Status === 'NoBooks') {

                    changeOutput([])

                } else if (response.data.Status === 'Error') {

                    alert('Error fetching Book Data !')
                    return;

                } else {

                    changeOutput(response.data.data)

                }
            }
        ).catch()
    }

    useEffect(() => {
          if (!token || !userId) {
             navigate("/")
            return
           }
        fetchData()
    }, [])

    return (
        <div>

            <HomeNavbar />
            <div className="container mt-5">
                <div className="h4 mt-4 text-center fw-bold  p-3">Assigned Books</div>
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                        <div className="row g-2">

                            {output.map((value, index) => {

                                return (

                                    <div className="col-12">
                                        <div className="card bg-light shadow border rounded mb-2">
                                            <div className="row align-items-center">

                                                <div className="col-md-2">
                                                    <img
                                                        src={`http://localhost:4000/${value.bookId.image}`}
                                                        className="img-fluid rounded-start h-50 w-50"
                                                        alt={value.title}
                                                        style={{ height: "90px", objectFit: "cover" }}
                                                    />
                                                </div>

                                                <div className="col-md-10">
                                                    <div className="card-body py-2 px-3 d-flex align-items-center justify-content-between">
                                                        <div>
                                                            <h6 className="card-title mb-1">{value.bookId.title}</h6>
                                                            <p className="card-text mb-0 text-muted">{value.bookId.author}</p>
                                                        </div>

                                                      
                                                    </div>

                                                </div>

                                            </div>
                                        </div>
                                    </div>

                                )
                            })}

                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default MyBooks