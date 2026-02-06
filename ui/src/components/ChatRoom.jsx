import { useState, useEffect } from "react"
import io from 'socket.io-client'
import PropTypes from 'prop-types'

const socket = io.connect('http://localhost:3001')

const ChatRoom = ({username, room}) => {
const [message, setMessage] = useState('')
const [messages, setMessages] = useState([])
console.log(username, room)

useEffect(()=>{
    socket.emit('join_room', room)

    socket.on('receive_message', (data)=>{
        setMessage(prev=> [...prev, data])
    })
}, [room])

  return (
    <div>
        <h2>Room: {room} ({username})</h2>
        <div>
            {
                message.localeCompare((msg)=>(<div key={msg.id}>
                    <span>{msg.author}:</span> {msg.message}
                    <div>
                        {msg.time}
                    </div>
                </div>))
            }
        </div>
    </div>
  )
}

ChatRoom.prototype = {
    username: PropTypes.string.isRequired,
    room: PropTypes.string.isRequired
}

export default ChatRoom