import React, { useState } from "react";

// Sample nested comments
const initialComments = [
  { name: "Harshi", text: "Super video! Learned a lot.", replies: [{ name: "Ravi", text: "Yes! I loved it too.", replies: [] }] },
  { name: "Sohan", text: "Very helpful.", replies: [{ name: "Priya", text: "Indeed!", replies: [] }] },
  { name: "Amit", text: "Great content!", replies: [] },
  { name: "Sneha", text: "Awesome tutorial!", replies: [] },
  { name: "Vikram", text: "Good job!", replies: [] },
];

const Comment = ({ comment }) => (
  <div className="bg-white rounded-md p-3 mb-2">
    <div className="flex items-center gap-3 mb-1">
      <span className="text-2xl">👤</span>
      <span className="font-bold text-sm">{comment.name}</span>
    </div>
    <p className="text-sm ml-9">{comment.text}</p>
  </div>
);

const CommentList = ({ comments }) => {
  return comments.map((comment, index) => (
    <div key={index} className="ml-0">
      <Comment comment={comment} />
      {comment.replies && comment.replies.length > 0 && (
        <div className="ml-8 border-l-2 border-gray-300 pl-4">
          <CommentList comments={comment.replies} />
        </div>
      )}
    </div>
  ));
};

const CommentBox = () => {
  const [comments, setComments] = useState(initialComments);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const handlePost = () => {
    if (!name.trim() || !text.trim()) return;
    const newComment = { name, text, replies: [] };
    setComments([newComment, ...comments]);
    setName("");
    setText("");
  };

  return (
    <div className="bg-gray-100 p-5 mt-5 flex justify-center w-2/3">
      <div className="w-[800px]">
        <h2 className="text-lg font-bold mb-3 w-1/2">Comments</h2>
        
        {/* Input box */}
        <div className="flex flex-col gap-2 mb-5">
          <input
            type="text"
            placeholder="Name"
            className="p-2 border border-gray-300 rounded-md text-sm"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <textarea
            placeholder="Add a public comment..."
            className="p-2 border border-gray-300 rounded-md text-sm resize-none h-20"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            onClick={handlePost}
            className="self-end bg-blue-600 text-white px-4 py-1 rounded-md font-semibold hover:bg-blue-700"
          >
            Comment
          </button>
        </div>

        {/* Comments list */}
        <CommentList comments={comments} />
      </div>
    </div>
  );
};

export default CommentBox;

