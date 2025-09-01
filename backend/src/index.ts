import { WebSocketServer , WebSocket } from "ws";

const wss = new WebSocketServer({port : 8080});

interface allSocket {
    socket:WebSocket,
    roomId:String
}



const allSockets: allSocket[] = []

wss.on("connection",(socket)=>{
    console.log("user connected")

    // message format 

// {
//     type: "join",
//     payload:{
//         roomId:'124'
//     }
// }


// {
//     type: "chat",
//     payload:{
//         message : "hello"
//     }
// }

    socket.on("message", (message) => {
        //@ts-ignore
        const parseMessage = JSON.parse(message)

        // for joining room
        if(parseMessage.type == "join"){
            allSockets.push({
                socket,
                roomId: parseMessage.payload.roomId
            })
            socket.send("room joined")
        }

        //for chatting
        if(parseMessage.type == "chat"){
           const currentSocket = allSockets.find(s => socket == s.socket )
           if(currentSocket == null ){ socket.send("first create or join room")}

           const  currentRoomId = currentSocket?.roomId

           allSockets.map((s) => {
                if(s.roomId == currentRoomId){
                    s.socket.send(parseMessage.payload.message);
                }
           })
        }
    })
})



