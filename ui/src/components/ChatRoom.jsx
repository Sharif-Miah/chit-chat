import { useState, useEffect } from "react"
import io from 'socket.io-client'
import PropTypes from 'prop-types'


const ChatRoom = ({username, room}) => {

console.log(username, room)

  return (
    <div>ChatRoom</div>
  )
}

ChatRoom.prototype = {
    username: PropTypes.string.isRequired,
    room: PropTypes.string.isRequired
}

export default ChatRoom