import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import '../CSS/Create.css'
import axios from 'axios'

const Create = () => {
let [username, setUserName] = useState();
let [id, setId] =useState();
let [name, setName] = useState();
let [email, setEmail] = useState();
let [phone, setPhone] = useState();
let [website, setWebsite] = useState();
let [address, setAddress] = useState();
let [company, setCompany] = useState();

let navigate = useNavigate();

let createUser = (e) => {
  e.preventDefault();
  console.log(id, username, name, email, phone, website, address, company );
  let payload = {id, username, name, email, phone, website, address, company};
  axios.post("http://localhost:3000/users", payload)
  .then(()=>{
    console.log("Data is Created Successfully");
    navigate('/')
  })
  .catch(()=>{
    console.log("Error while creating data");
  })
}

let back = () => {
  navigate('/')
}

  return (
    <div id='create'>
        <div id='createcard'>
          <div className='head'>
              <h2>Create New User</h2>
          </div>
          <div className='form'>
            <table>
              <tr>
                <td>Username: </td>
                <td><input type="text" onChange={(e)=>{setUserName(e.target.value)}} required /></td>
              </tr>
              <tr>
                <td>UserId: </td>
                <td><input type="number" onChange={(e)=>{setId(e.target.value)}} required /></td>
              </tr>
              <tr>
                <td>Name: </td>
                <td><input type="text" required onChange={(e)=>{setName(e.target.value)}}/></td>
              </tr>
              <tr>
                <td>Email: </td>
                <td><input type="email" required onChange={(e)=>{setEmail(e.target.value)}} /></td>
              </tr>
              <tr>
                <td>Phone: </td>
                <td><input type="tel" required maxLength={10} onChange={(e)=>{setPhone(e.target.value)}} /></td>
              </tr>
              <tr>
                <td>Website: </td>
                <td><input type="text" required onChange={(e)=>{setWebsite(e.target.value)}} /></td>
              </tr>
              <tr>
                <td>Address: </td>
                <td><input type="text" required onChange={(e)=>{setAddress(e.target.value)}} /></td>
              </tr>
              <tr>
                <td>Company: </td>
                <td><input type="text" required onChange={(e)=>{setCompany(e.target.value)}} /></td>
              </tr>
            </table>
          </div>
          <div className='head footer'>
              <h2 onClick={createUser}>Create</h2>
              <h2>|</h2>
              <h2 onClick={back}>Back</h2>
          </div>

        </div>
    </div>
  )
}

export default Create