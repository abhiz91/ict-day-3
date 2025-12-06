import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const View = () => {
  var [student, setStudent] = useState([])
  var navigate=useNavigate([])

  axios.get("http://localhost:3010/view")
    .then((res) => {
      console.log(res.data)
      setStudent(res.data)

    })
          const handledelete = (id) => {
            console.log(id)
            axios.delete("http://localhost:3010/remove/" + id)
              .then((res) => {
              alert(res.data)
            })
          }
  const handleupdate = (val) => {
    navigate("/add",{state: {val}})
     }
            
  return (
      <div>
          <br /> <br />
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Full Name</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Year</TableCell>
            </TableRow>
          </TableHead>
                  <TableBody>
                      {student.map((val) => {
                          return (
                            <TableRow>
                              <TableCell>{val.name}</TableCell>
                              <TableCell>{val.age}</TableCell>
                              <TableCell>{val.department}</TableCell>
                              <TableCell>{val.year}</TableCell>
                              <Button variant="outlined" onClick={() => { handledelete(val._id) }}>DELETE</Button> &nbsp; 
                              <Button variant="outlined" onClick={() => {handleupdate(val)}}>UPDATE</Button>
                            </TableRow>
                          );
                      })}    
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default View