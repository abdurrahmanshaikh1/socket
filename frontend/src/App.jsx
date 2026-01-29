
import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { nanoid } from 'nanoid';

const socket = io.connect('http://localhost:3000');

const App = () => {
  const id = nanoid(6);
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);
  const [typing, setTyping] = useState(false)



  const formSubmit = (e) => {
    e.preventDefault();
    socket.emit('chat', { message});
    setMessage('');
  };

  const typingHandler = ()=>{
    socket.emit('typing')
    setTimeout(() => {
      socket.emit('stop_typing')
    }, 5000);
  }



  useEffect(() => {
    socket.on('chat', (payload) => {
      setChat((prev) => [...prev, payload]);
    });

    socket.on('typing', ()=> {
    setTyping(true)
  })

  socket.on('stop_typing', ()=> {
    setTyping(false)
  })
  }, []);

  

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/30 to-gray-900 text-white p-4 md:p-8 flex flex-col">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
          Chat App
        </h1>
        <p className="text-gray-400 mt-2">Your ID: <span className="font-mono bg-gray-800 px-3 py-1 rounded-full text-sm">{id}</span></p>
      </header>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto mb-8 p-6 bg-black/20 backdrop-blur-xl rounded-3xl border border-gray-700/50 shadow-2xl max-h-96 md:max-h-[500px] space-y-4">
        {chat.map((item, index) => (
          <div
            key={index}
            className={`flex ${item.id === id ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
          >
            <div className={`max-w-xs md:max-w-md p-4 rounded-2xl shadow-lg backdrop-blur-md ${
              item.id === id
                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-right'
                : 'bg-gray-800/50 border border-gray-600/50'
            }`}>
              <p className="text-sm md:text-base break-words">{item.message}</p>

              {item.id && (
                <span className={`text-xs opacity-75 block mt-1 ${
                  item.id === id ? 'text-cyan-200' : 'text-gray-400'
                }`}>
                  {item.id === id ? 'You' : `ID: ${item.id.slice(0,6)}...`}
                </span>
              )}

              
            </div>
            {typing? <p>typing...</p> : <p></p>}
            
          </div>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={formSubmit} className="bg-black/30 backdrop-blur-xl rounded-2xl p-4 border border-gray-700/50 shadow-xl flex gap-3 items-end">
        <input

          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            console.log(e.target.value);
            typingHandler()
          }}
          type="text"
          placeholder="Send a message..."
          className="flex-1 bg-gray-900/50 border border-gray-600/50 focus:border-cyan-500 focus:outline-none rounded-xl px-5 py-3 text-white placeholder-gray-400 transition-all duration-300 shadow-inner resize-none max-h-24"
          maxLength={500}
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-cyan-500/25 transform hover:scale-105 active:scale-95 transition-all duration-200 whitespace-nowrap"
          disabled={!message.trim()}
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default App;
























// import React, { useEffect, useState, useRef, useCallback } from 'react';
// import { io } from 'socket.io-client';
// import { nanoid } from 'nanoid';

// const socket = io('http://localhost:3000');

// const App = () => {
//   const id = nanoid();
//   const [message, setMessage] = useState('');
//   const [chat, setChat] = useState([]);
//   const [typing, setTyping] = useState(false);
//   const messagesEndRef = useRef(null);
//   const typingTimeoutRef = useRef(null);

//   const scrollToBottom = useCallback(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, []);

//   useEffect(() => {
//     scrollToBottom();
//   }, [chat, scrollToBottom]);

//   useEffect(() => {
//     const handleChat = (payload) => {
//       setChat((prev) => [...prev, payload]);
//     };

//     const handleTyping = () => {
//       setTyping(true);
//     };

//     const handleStopTyping = () => {
//       setTyping(false);
//     };

//     socket.on('chat', handleChat);
//     socket.on('typing', handleTyping);
//     socket.on('stop_typing', handleStopTyping);

//     return () => {
//       socket.off('chat', handleChat);
//       socket.off('typing', handleTyping);
//       socket.off('stop_typing', handleStopTyping);
//     };
//   }, []);

//   const sendMessage = (e) => {
//     e.preventDefault();
//     if (message.trim()) {
//       socket.emit('chat', { message: message.trim(), id });
//       setMessage('');
//       socket.emit('stop_typing');
//       if (typingTimeoutRef.current) {
//         clearTimeout(typingTimeoutRef.current);
//         typingTimeoutRef.current = null;
//       }
//     }
//   };

//   // Fixed typing logic - ek hi useEffect
//   useEffect(() => {
//     if (typingTimeoutRef.current) {
//       clearTimeout(typingTimeoutRef.current);
//     }

//     if (message.trim()) {
//       socket.emit('typing');
//       typingTimeoutRef.current = setTimeout(() => {
//         socket.emit('stop_typing');
//       }, 2000);
//     } else {
//       socket.emit('stop_typing');
//     }

//     return () => {
//       if (typingTimeoutRef.current) {
//         clearTimeout(typingTimeoutRef.current);
//       }
//     };
//   }, [message]);

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-between p-4 md:p-8 font-sans">
//       {/* Header */}
//       <div className="w-full max-w-2xl text-center mb-8">
//         <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 drop-shadow-2xl">
//           Live Chat
//         </h1>
//         <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl p-4 border border-gray-200">
//           <p className="text-gray-700 text-lg font-semibold mb-2">Real-time messaging</p>
//           <div className="text-sm text-gray-500 bg-indigo-50 px-4 py-2 rounded-xl inline-flex items-center gap-2">
//             <span>Your ID:</span>
//             <span className="font-mono bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-bold text-sm border-2 border-indigo-200">
//               {id.slice(0, 8)}...
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Messages Container */}
//       <div className="w-full max-w-2xl flex-1 bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-200 flex flex-col max-h-[70vh]">
//         <div className="flex-1 p-8 overflow-y-auto space-y-6 pr-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
//           {chat.map((item, index) => (
//             <div key={index} className={`flex ${item.id === id ? 'justify-end' : 'justify-start'}`}>
//               <div className={`max-w-[70%] p-6 rounded-3xl shadow-lg transition-all duration-300 group ${
//                 item.id === id
//                   ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white ml-16 transform hover:-translate-y-1'
//                   : 'bg-white border border-gray-200 text-gray-900 mr-16 hover:shadow-xl'
//               }`}>
//                 <p className="text-base md:text-lg leading-relaxed font-medium">{item.message}</p>
//                 <div className={`mt-3 flex items-center gap-3 opacity-80 group-hover:opacity-100 transition-opacity duration-300 ${
//                   item.id === id ? 'justify-end' : 'justify-start'
//                 }`}>
//                   <div className={`w-2.5 h-2.5 rounded-full animate-ping ${
//                     item.id === id ? 'bg-white/70' : 'bg-indigo-500'
//                   }`}></div>
//                   <span className="text-xs font-mono font-semibold tracking-wide">
//                     {item.id === id ? 'You' : `ID: ${item.id.slice(0, 8)}...`}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
          
//           {/* Typing indicator */}
//           {typing && (
//             <div className="flex justify-start">
//               <div className="bg-white border border-gray-200 mr-16 max-w-md p-5 rounded-3xl shadow-lg backdrop-blur-sm">
//                 <div className="flex items-center gap-3">
//                   <div className="flex space-x-1.5">
//                     <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce"></div>
//                     <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
//                     <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
//                   </div>
//                   <span className="text-base font-semibold text-gray-700">Someone is typing...</span>
//                 </div>
//               </div>
//             </div>
//           )}
          
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input Form */}
//         <form onSubmit={sendMessage} className="p-8 bg-gradient-to-r from-indigo-50 via-white to-purple-50 border-t border-gray-200">
//           <div className="flex gap-4 max-w-2xl mx-auto">
//             <input
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               type="text"
//               placeholder="Type your message..."
//               className="flex-1 bg-white/50 border-2 border-gray-200 focus:border-indigo-500 focus:outline-none rounded-3xl px-8 py-6 text-xl font-medium shadow-xl hover:shadow-2xl transition-all duration-300 placeholder-gray-500 backdrop-blur-sm resize-none focus:placeholder-transparent"
//               maxLength={500}
//             />
//             <button
//               type="submit"
//               disabled={!message.trim()}
//               className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-indigo-600 text-white font-black text-xl px-12 py-6 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 active:scale-95 whitespace-nowrap min-w-[120px] border border-transparent hover:border-indigo-300"
//             >
//               Send →
//             </button>
//           </div>
//         </form>
//       </div>

//       <div className="mt-8 text-center text-sm text-gray-500 max-w-2xl">
//         Open multiple tabs to test real-time chat
//       </div>

//       <style jsx>{`
//         .scrollbar-thin::-webkit-scrollbar {
//           width: 6px;
//         }
//         .scrollbar-thin::-webkit-scrollbar-track {
//           background: transparent;
//         }
//         .scrollbar-thin::-webkit-scrollbar-thumb {
//           background: rgba(156, 163, 175, 0.5);
//           border-radius: 3px;
//         }
//         .scrollbar-thin::-webkit-scrollbar-thumb:hover {
//           background: #9CA3AF;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default App;










































// import React from 'react'
// import { useEffect } from 'react'
// import { useState } from 'react'
// import {io} from 'socket.io-client'
// import {nanoid} from 'nanoid'

// const socket = io.connect('http://localhost:3000')

// const App = () => {
//   const id =  nanoid(6)
//   const [message, setMessage] = useState('')
//   const [chat, setChat] = useState([])
  

//   useEffect(() => {
    
//   socket.on('chat', (payload)=> {
//     setChat(prev=> [...prev , payload])
//   })
//   }, [])
  

//   const formSubmit = (e)=> {
//     e.preventDefault()
//     socket.emit('chat', {message})
//     setMessage("")
//   }

//   return (
//     <>
//       <form action="" onSubmit={formSubmit}>
//         <input value={message} onChange={(e)=> {setMessage(e.target.value)}}  type="text" placeholder='send a message' />
//         <input type="submit" value={'send'}/>
//       </form>

//       {
//         chat.map((item,index)=>{
//           return <p  key={index}>{item.message} id={id}</p>
//         })
//       }
        

//     </>
//   )
// }

// export default App


























































// import { useEffect, useState } from "react";
// import { io } from "socket.io-client";

// const socket = io("http://localhost:3000");

// export default function App() {
//   const [message, setMessage] = useState("");
//   const [messages, setMessages] = useState([]);

//   useEffect(() => {
//     socket.on("chat", (msg) => {
//       setMessages((prev) => [...prev, msg]);
//     });

//     return () => socket.off("chat");
//   }, []);

//   const sendMessage = () => {
//     if (!message.trim()) return;
//     socket.emit("chat", message);
//     setMessage("");
//   };

//   return (
//     <div className="min-h-screen bg-black flex items-center justify-center">
//       <div className="w-[350px] bg-zinc-900 p-4 rounded-xl shadow-lg">
//         <h2 className="text-white text-xl font-bold mb-3 text-center">
//           Realtime Chat
//         </h2>

//         <div className="h-60 overflow-y-auto mb-3 space-y-2">
//           {messages.map((msg, i) => (
//             <div
//               key={i}
//               className="bg-zinc-800 text-white p-2 rounded-lg text-sm"
//             >
//               {msg}
//             </div>
//           ))}
//         </div>

//         <input
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           placeholder="Type message..."
//           className="w-full p-2 rounded bg-zinc-800 text-white outline-none"
//         />

//         <button
//           onClick={sendMessage}
//           className="w-full mt-2 bg-green-500 hover:bg-green-600 text-black font-bold p-2 rounded"
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }