// src/components/VideoActions.js

import React, { useState } from "react";


const VideoActions = () => {
  const [likes, setLikes] = useState(120); // initial like count
  const [dislikes, setDislikes] = useState(10); // initial dislike count
  const [subscribed, setSubscribed] = useState(false);

  const handleLike = () => setLikes((prev) => prev + 1);
  const handleDislike = () => setDislikes((prev) => prev + 1);
  const handleSubscribe = () => setSubscribed((prev) => !prev);

  return (
    <div className="flex flex-col gap-3 mt-4 w-[800px]">
      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleLike}
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          👍 Like
        </button>
        <button
          onClick={handleDislike}
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          👎 Dislike
        </button>
        
         <button
  onClick={handleSubscribe}
  className={`px-4 py-2 rounded ${
    subscribed ? "bg-gray-400 text-white" : "bg-red-600 text-white hover:bg-red-700"
  }`}
>
  🔔 {subscribed ? "Subscribed" : "Subscribe"}
</button>


      {/* Counts */}
      <div className="flex gap-4 text-sm text-gray-700">
        <span>{likes} likes</span>
        <span>{dislikes} dislikes</span>
      </div>
    </div>
    </div>
  );
};

export default VideoActions;
