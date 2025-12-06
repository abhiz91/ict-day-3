import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <div>
          <AppBar>
              <Toolbar>
                  <Link to="/add">
                      <Button variant='contained'>ADD</Button>
                  </Link> &nbsp; &nbsp;
                  <Link to="/">
                      <Button variant='contained'>VIEW</Button>
                  </Link>
              </Toolbar>
          </AppBar>
    </div>
  )
}

export default Navbar