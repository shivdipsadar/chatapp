import {useEffect, useState } from 'react'
import './App.css'

function App() {
    const [input, setInput] = useState('')
    const [socket, setSocket] = useState<WebSocket | null>(null)
    const [messages, setMessages] = useState<string[]>([])
    const [roomId, setRoomId] = useState('')
    const [inputRoom, setInputRoom] = useState('')

    useEffect(() => {
        const ws = new WebSocket('ws://localhost:8080');
        setSocket(ws)
        
       ws.onmessage = (event) => {
            const data = event.data
            
              setMessages((prevMessages) => [...prevMessages, data]);
            
        };
    },[])

     useEffect(() => {
    if (socket && roomId) {
      socket.send(
        JSON.stringify({
          type: "join",
          payload: {
            roomId: roomId,
          },
        })
      );
    }
  }, [roomId, socket]);
  
    //@ts-ignore
    const handleInputChange = (input)=>{
      setInput(input.target.value)
    }

    const handleSendMessage = () =>{
      //@ts-ignore
        socket.send(JSON.stringify({
            "type":"chat",
            "payload":{
              "message":input
            }
        }))
    }

  
  return(
  <div className="bg-black p-5 w-full h-screen">
    <div className='w-full flex justify-end'>
      <input type="text" onChange={event => setInputRoom(event.target.value)}placeholder="Room ID" className="p-2 rounded border h-[4%] p-4 border-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"/>
      <button onClick={()=>setRoomId(inputRoom)}className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 ml-2">Join Room</button>
    </div>
    <div className="w-full h-[88%] p-2 bg-black overflow-y-auto hide-scrollbar ">
      {messages.map((msg,index)=>{
        return <div  key={index} className="bg-slate-200 w-70 overflow-auto m-2 p-2 rounded">{msg}</div>
      })}
    </div>

    <div className="w-full h-[8%] bg-black text-white flex items-center gap-2 p-4">
      <input
        onChange={handleInputChange}
        type="text"
        placeholder="Type a message..."
        className="flex-1 p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button  onClick={handleSendMessage}  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Send
      </button>
    </div>
</div>

  )
}

export default App
