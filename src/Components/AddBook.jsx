import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AddBook = () => {

    const [token] = useState(sessionStorage.getItem('token'))

    const navigate = useNavigate()

    const [input,changeInput] = useState(
    {
       title: "",
       author:"",
       image:null

    });

    const inputHandler = (event) => {

        if(event.target.name === 'image')
        {
            changeInput({...input,image : event.target.files[0]})
        }else{
     
            changeInput({...input,[event.target.name]:event.target.value})

        }
        

    }

    const readValues = () => {

        if(input.title.trim() === '' || input.author.trim() === '' || !input.image)
        {
            alert("Please Fill All Fields")
            return;
        }

      
        const formData = new FormData()
        formData.append("title",input.title)
        formData.append("author",input.author)
        formData.append("image",input.image)

        axios.post("http://localhost:4000/addBook",formData,{headers : {token : token}}).then(
            (response) => {
                if(response.data.Status === 'BookAlreadyExists')
                {
                    alert('Book Already Exists')

                }else if(response.data.Status === 'Unauthorized')
                {
                     alert('Access Denied only Admin Can Access this Page !')
                     navigate('/')

                }else if(response.data.Status === 'Error')
                {
                    alert('Something Went Wrong, try Again !')

                }else{

                    alert('Book Added Successfully')
                    navigate('/viewBooks')
                }
            }
        )
    }



  return (
    <div>
        <div className="container light shadow border p-5 mt-4" style={{maxWidth:'440px'}}>
            <div className="row">
                <h4 className="m-3 text-center fw-bold pb-3">Add book</h4>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="row g-3">
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Book Title:</label>
                            <input type="text" className="form-control" name = "title" value={input.title} onChange={inputHandler} />
                        </div>
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Author: </label>
                            <input type="text" className="form-control" name="author" value={input.author} onChange={inputHandler} />
                        </div>
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Image:</label>
                            <input type="file" id="" className="form-control" name = "image" onChange={inputHandler} />
                        </div>
                        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12 text-center">
                            <button className="btn btn-success w-100 mt-3" onClick={readValues}>Add Book</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AddBook