
import React, { useState } from 'react'
import axios from 'axios'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';



const Register = () => {
    const[name,setName]=useState("")
    const[city,setCity]=useState("")

    const handleSubmit=(e)=>{
        e.preventDefault()

        axios.post("https://jsonplaceholder.typicode.com/users",{
        name:name,
        address:{city:city}
        .then((response)=>{
            alert("sucussfully created user with ID:"(response.data.id));
            setName("")
            setCity("")
        }).catch((error)=>{
            console.log("error in fetching data",error)
        })
        })
       
    }
  return (
    <div>
        <h2>Create User</h2>
        <form onSubmit={handleSubmit}>
            
            
        <TextField id="outlined-basic" label="Name" value={name} onChange={(e)=>setName(e.target.value)} variant="outlined" />
            <br />
            <br />

        <TextField id="outlined-basic" label="City" value={city} onChange={(e)=>setCity(e.target.value)} variant="outlined" />
            <br />
            <br />
        <Button variant="contained">Submit</Button>
        </form>
    </div>
    
  )
}

export default Register