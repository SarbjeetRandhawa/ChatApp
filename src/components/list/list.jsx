import React from 'react'
import Userinfo from './userinfo/userinfo'
import Chatlist from './chatlist/chatlist'
import "./list.css"

function list() {
  return (
    <div className='list'>
     <Userinfo/>
     <Chatlist/>
    </div>
  )
}

export default list