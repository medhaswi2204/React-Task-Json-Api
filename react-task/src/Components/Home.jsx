import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../CSS/Home.css'
import { Link } from 'react-router-dom'

const Home = () => {
  let [user, setUser] = useState([])


  let fetchData = async() => {
    let data1 = await axios.get("http://localhost:3000/users")
    console.log(data1);
    let {data} = data1;
    console.log(data);
    setUser(data);  
  } 

  useEffect(() => {
    fetchData()
  },[])


  let deleteUser = (id) => {
      if(window.confirm("Do you want to delete this User Data?")){
        axios.delete(`http://localhost:3000/users/${id}`)
        .then(()=> {
            console.log("User Data is Deleted Successfully");
            window.location.reload();
        })
        .catch(() => {
            console.log("Error occured while Deleting User Data");
        })
      }
  }

  return (
    <div id='home'>
        {/* <button>Create a new User</button> */}
        <h1><Link to='/create'  id='link1'>Create a new User</Link></h1>
        <div id='body'>
        {
          user.length > 0 && user ? 
          user.map((value, index)=> {
            return(
          <div id='card' key={index}>
            <div id='image'>
                <img src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${value.username}`} alt={value.username} />
            </div>
            <div id='details'>
              <h2>{value.username}</h2>
              <p>Name: {value.name}</p>
              <p>Email: {value.email}</p>
              <p>PhoneNo: {value.phone}</p>
              <p>Website: {value.website}</p>
              <p>Address: {value.address}</p>
              <p>Company: {value.company}</p>
            </div>
            <div id='foot'>
              <span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart" viewBox="0 0 16 16">
  <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
</svg></span>
              <span>|</span>
              <span><Link to={`/edit/${value.id}`} ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
  <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
  <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"/>
</svg></Link></span>
              <span>|</span>
              <span onClick={() => {deleteUser(value.id)}}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16">
  <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
</svg></span>
            </div>
          </div>

            )
          })
          : <h1>Data Not Found</h1>
        }
      </div>
        {/* <h1 onClick={fetchData}>Get Data</h1> */}
    </div>
  )
}

export default Home