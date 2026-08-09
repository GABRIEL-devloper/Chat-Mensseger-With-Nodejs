import './App.css'
import MessageText from './components/MessageText';
import {useState,useRef,useEffect} from 'react';
import {io} from 'socket.io-client';
function App() {
  const [messages,setMessages] = useState([]);
  const inputRef = useRef(null);
  const socket = io('http://localhost:3000');

  function submitMessage() {
    const message = inputRef.current.value;
    if (message.trim() !== '') {
      socket.emit('message', message);
      inputRef.current.value = '';
    }
  }

  useEffect(() => {
    socket.on('message', (newMessage) => {
      setMessages(prev => [...prev,newMessage]);
    });

    return () => socket.off("message");
  },[]);

  return (
    <div className="flex flex-col-reverse w-full min-h-screen">
      <div className="flex flex-row w-full h-[90px] bg-mauve-400 p-3 gap-3">
        <input ref={inputRef} type="text" placeholder="Type a message..." className="flex-1 bg-white text-mauve-12 w-full h-full rounded-2xl placeholder:text-mauve-8 focus:outline-none" />
        <button className="bg-mauve-600 text-white px-4 py-2 rounded-2xl hover:bg-mauve-700 focus:outline-none" onClick={submitMessage}>Submit</button>
      </div>
      <div className="flex flex-col w-[40px] h-full items-center justify-center">
        {messages.map((message,index) => (
        <MessageText key={index} message={message} />
        ))}
      </div>
    </div>
  )
}

export default App
