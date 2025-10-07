import React, { useEffect, useState } from 'react';

const LiveChat = () => {
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState([
    'User1: Hello!',
    'User2: What a cool video!',
    'User3: LOL',
    '💬 User4: Amazing content!',
  '💬 User5: Nice tutorial!',
  '💬 User6: I learned a lot!',
  '💬 User7: Keep it up!',
  '💬 User8: Wow, thanks!',
  '💬 User9: Subscribed!',
  '💬 User10: Can you make more?',
  '💬 User11: Very helpful!',
  '💬 User12: Love this!',
  ]);

  const sendChat = () => {
    if (message.trim()) {
      setChats([...chats, `You: ${message}`]);
      setMessage('');
    }
  };

  return (
    <div className="mb-5">
      <h3 className="font-bold mb-2">Live Chat</h3>
      <div className="h-60 overflow-y-scroll bg-gray-100 p-2 rounded mb-2">
        {chats.map((chat, i) => (
          <div key={i} className="mb-1">{chat}</div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 border p-1 rounded"
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="bg-green-500 text-white px-3 rounded" onClick={sendChat}>Send</button>
      </div>
    </div>
  );
};

export default LiveChat;
