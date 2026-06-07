import axios from "axios";
import { useState, useRef, useEffect } from "react";

function Dashboard(){
   const[prompt,setPrompt]=useState("");
   const[loading,setLoading]=useState(false);
   const [messages, setMessages] = useState([]);

   const messagesEndRef = useRef(null);
   useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

   const handleSubmit=async(e)=>{
     e.preventDefault();
     if(!prompt.trim()){
        return;
     }

     const userMessage = { role: "user", text: prompt };
     setMessages((prev) => [...prev, userMessage]);
     const currentPrompt = prompt;
     setPrompt("");
     setLoading(true);
     
     try{
       const res=await axios.post("https://ai-chatbot-eo7e.onrender.com/chat/ask",{ message: currentPrompt });

       const aiMessage = { role: "ai", text: res.data.reply };
       setMessages((prev) => [...prev, aiMessage]);
     }
     catch(err){
       console.error("Error Fetching AI response:",err);
       setMessages((prev) => [...prev, { role: "ai", text: "Sorry, something went wrong!" }]);
     }
     finally{
     setLoading(false);
     }
   }

    return(
        <div className="flex h-screen w-full bg-[#131314] text-[#e3e3e3] font-sans">
      
      <div className="w-[260px] bg-[#1e1f20] flex flex-col justify-between p-5 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-white mb-6 pl-2">Gemini Clone</h2>
          
          <div className="flex flex-col gap-2">
            <div className="p-3 text-sm text-gray-400 hover:bg-[#282a2c] rounded-lg cursor-pointer">
              + New Chat
            </div>
            <div className="p-3 text-sm text-gray-400 hover:bg-[#282a2c] rounded-lg cursor-pointer">
              🕒 Chat History
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-4 flex gap-2">
          <button className="flex-1 p-2 cursor-pointer rounded-md border border-gray-600 text-sm text-center text-white">
            Sign In
          </button>
          <button className="flex-1 p-2 cursor-pointer rounded-md bg-white text-black text-sm font-medium text-center">
            Sign Up
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col h-full relative">
        
        <div className="p-4 bg-[#131314] border-b border-[#202124] text-sm font-medium text-gray-400 pl-8">
          Gemini 2.5 flash 
        </div>

        <div className="flex-1 px-[15%] py-6 overflow-y-auto flex flex-col gap-6">
          {messages.length === 0 ? (
            <div className="mt-[20vh] text-left">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 bg-clip-text text-transparent mb-2">
                Hello, Dev
              </h1>
              <p className="text-lg text-gray-400">Ask me anything to start the conversation.</p>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start gap-3 items-start"}`}
              >
                {msg.role === "ai" && (
                  <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center font-bold text-xs text-white shrink-0">
                    G
                  </div>
                )}
    
                <div 
                  className={`max-w-[75%] px-5 py-3 rounded-2xl text-base leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user" 
                      ? "bg-[#282a2c] text-white" 
                      : "text-[#e3e3e3] pt-0.5"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex gap-3 items-center text-gray-500 italic animate-pulse">
              <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center font-bold text-xs text-white shrink-0">
                G
              </div>
              <span>Thinking...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="px-[15%] py-4 bg-[#131314]">
          <form onSubmit={handleSubmit} className="flex bg-[#1e1f20] rounded-full px-5 py-1.5 items-center">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask Gemini Anything..."
              className="flex-1 bg-transparent border-none text-white text-base py-2.5 outline-none placeholder-gray-500"
              disabled={loading}
            />
            <button 
              type="submit" 
              disabled={loading} 
              className="bg-[#282a2c] text-white px-5 py-2.5 rounded-full text-sm font-medium disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>

      </div>
    </div>

    )
}


export default Dashboard;