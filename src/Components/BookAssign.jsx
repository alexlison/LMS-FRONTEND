import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const BookAssign = () => {

    const { bookId } = useParams()
    const token = sessionStorage.getItem("token")


    const navigate = useNavigate()

    const[input,changeInput] = useState({
      
        bookId:"",
        studentId:""
    })


    const [students,setStudents] = useState([])
    const [studentId,setStudentId] = useState("")
    const [bookTitle ,setbookTitle] = useState("")
    

    const inputHandler = (event) =>{

        changeInput({...input,[event.target.name]: event.target.value})

    }

    const loadStudents = () => {

        axios.post("http://localhost:4000/viewStudents",
        {},
        {headers : {token : token, 'Content-Type' : 'application/json'}}).then(
            (response) => {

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
                 
                        setStudents(response.data.data)
                }
            }
        ).catch((err) => {
            console.log("error", err);
        })
    }


    const readValues = () => {

         if (!studentId) {
           alert("Select a student");
         return;
        }

        axios.post("http://localhost:4000/bookAssign",
            {
                bookId: bookId,
                studentId: studentId
            },
            { headers: {token,'Content-Type':'application/json'}} ).then(
             
                (res) => {

                if(res.data.Status === 'BookAlreadyAssigned')
                {
                    alert('Book Already Assigned')

                }else if(res.data.Status === 'InvalidAuthentication')
                {
                    alert('Invalid Authentication !')
                    navigate('/')
                    
                }else if (res.data.Status === 'Unathorized')
                {
                    alert('Admin Can only Access this page !')
                    navigate('/')

                }else{

                    alert('Book Assigned Successfully')
                    navigate('/assignBooks')
                }
            }
        ).catch((e) => {
            console.log("Err ->",e)
        })
    }

    useEffect(() => { 
         if(!token)
         {
            alert("Please login again");
             navigate("/")
            return;
         }

         axios.post(`http://localhost:4000/getBookTitle/${bookId}`).then(
          (re) => {

            if(re.data.Status === 'Success')
            {
                console.log('title -->',re.data.data.title)
                setbookTitle(re.data.data.title)
            }
            
         }
         ).catch(
            (er) => {
                console.log('error -->',er)
            }
         )

    loadStudents()},[])

  return (
    <div>
        <div className="container mt-3 p-5 shadow light border mt-5 rounded" style={{maxWidth : '440px'}}>
            <div className="row">
                <h4 className="text-center fw-bold">Assign Book</h4>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="row g-3">
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Book Title</label>
                            <input type="text" readOnly className="form-control" value={bookTitle} />
                        </div>
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Assign Student</label>
                            <select value={studentId} className="form-select" onChange={(e) => setStudentId(e.target.value)}>

                                <option value="" readOnly> Select Student</option>
                                {students.map((s) => (
                                    
                                    <option key={s._id} value={s._id} > {s.name} </option>

                                ))}
                                 
                            </select>
                        </div>
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 text-center">
                            <button className="btn btn-success m-2" onClick={readValues}>Assign Book</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default BookAssign