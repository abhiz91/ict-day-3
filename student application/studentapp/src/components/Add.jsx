import { Button, TextField } from '@mui/material';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const Add = () => {
  var [data, setdata] = useState({ name: "", age: "", department: "", year: "" })
  var navigate = useNavigate()
  var location = useLocation()
  console.log(location.state)
  
  const handleinput = ((e) => {
    setdata({ ...data, [e.target.name]: e.target.value })
    console.log(data)
  })
  
  const handleadd =() => {
    if (location.state != null) {
      axios
        .put("http://localhost:3010/edit/" + location.state.val._id, data)
        .then((res) => {
          alert(res.data);
          navigate("/");
        });
    }
    else {
      axios.post("http://localhost:3010/add", data)
        .then((res) => {
          alert(res.data)
          navigate("/")
        })
    }
  }
  
    
  useEffect(() => {
    if (location.state != null) {
      setdata({
        ...data,
        name: location.state.val.name,
        age: location.state.val.name,
        department: location.state.val.department,
        year: location.state.val.year,
      })
    }
  }, [] //[] mandatory for editing
  )
 
  return (
    <div>
      <h1>ADD DETAILS</h1>
      <TextField label="Name" variant="outlined"
        name="name" value={data.name} onChange={handleinput} /> <br /> <br />
      <TextField label="Age" variant="outlined"
        name="age" value={data.age} onChange={handleinput} /> <br /> <br />
      <TextField label="Department" variant="outlined"
        name="department" value={data.department} onChange={handleinput} />  <br /> <br />
      <TextField label="Year" variant="outlined"
        name="year" value={data.year} onChange={handleinput} /> <br /> <br />
      <Button variant="contained" onClick={() => { handleadd() }}>ADD</Button>
    </div>
  )
}


export default Add