import '../CSS/Edit.css'
import React, { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import '../CSS/Create.css'
import axios from 'axios'

const Edit = () => {
  let [username, setUserName] = useState();
  let [id, setId] =useState();
  let [name, setName] = useState();
  let [email, setEmail] = useState();
  let [phone, setPhone] = useState();
  let [website, setWebsite] = useState();
  let [address, setAddress] = useState();
  let [company, setCompany] = useState();

  let {userid} = useParams()
  console.log(userid);

  let navigate = useNavigate();

  let back = () => {
    navigate('/')
  }

  useEffect(()=>{
    axios.get(`http://localhost:3000/users/${userid}`)
    .then((res)=>{
        console.log(res);
        let {data} = res;
        console.log(data);
        
        setId(data.id);
        setUserName(data.username);
        setName(data.name);
        setEmail(data.email);
        setPhone(data.phone);
        setWebsite(data.website);
        setAddress(data.address);
        setCompany(data.company)
    })
  },[])


  // Updating Data
  let updateUser = (e) => {
    e.preventDefault();
    let payload = {id, username, name, email, phone, website, address, company};
    console.log(payload);
    axios.put(`http://localhost:3000/users/${userid}`, payload)
    .then(()=>{
    console.log("Data is Updated Successfully");
    navigate('/')
  })
  .catch(()=>{
    console.log("Error while updating data");
  })
    
  }

  return (
    <div id='edit'>
        <div id='createcard'>
          <div className='head'>
              <h2>Edit User Details</h2>
          </div>
          <div className='form'>
            <table>
              <tr>
                <td>Username: </td>
                <td><input type="text" value={username} onChange={(e)=>{setUserName(e.target.value)}} required /></td>
              </tr>
              <tr>
                <td>UserId: </td>
                <td><input type="number" value={id} onChange={(e)=>{setId(e.target.value)}} required /></td>
              </tr>
              <tr>
                <td>Name: </td>
                <td><input type="text" value={name} required onChange={(e)=>{setName(e.target.value)}}/></td>
              </tr>
              <tr>
                <td>Email: </td>
                <td><input type="email" value={email} required onChange={(e)=>{setEmail(e.target.value)}} /></td>
              </tr>
              <tr>
                <td>Phone: </td>
                <td><input type="tel" value={phone} maxLength={10} required onChange={(e)=>{setPhone(e.target.value)}} /></td>
              </tr>
              <tr>
                <td>Website: </td>
                <td><input type="text" value={website} required onChange={(e)=>{setWebsite(e.target.value)}} /></td>
              </tr>
              <tr>
                <td>Address: </td>
                <td><input type="text" value={address} required onChange={(e)=>{setAddress(e.target.value)}} /></td>
              </tr>
              <tr>
                <td>Company: </td>
                <td><input type="text" value={company} required onChange={(e)=>{setCompany(e.target.value)}} /></td>
              </tr>
            </table>
          </div>
          <div className='head footer'>
              <h2 onClick={updateUser}>Edit</h2>
              <h2>|</h2>
              <h2 onClick={back}>Back</h2>
          </div>

        </div>
    </div>
  )
}

export default Edit