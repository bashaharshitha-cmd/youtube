// src/components/SuggestedVideos.js
import React from 'react';

const videos = [
  { id: '3JZ_D3ELwOQ', title: 'Suggested Video 1', channel: 'Some Channel', views: '1.2M views' },
  { id: 'L_jWHffIx5E', title: 'Suggested Video 2', channel: 'Another Channel', views: '800K views' },
  { id: '3JZ_D3ELwOQ', title: 'Suggested Video 1', channel: 'Some Channel', views: '1.2M views' },
  { id: 'L_jWHffIx5E', title: 'Suggested Video 2', channel: 'Another Channel', views: '800K views' },
  { id: '3JZ_D3ELwOQ', title: 'Suggested Video 1', channel: 'Some Channel', views: '1.2M views' },
  { id: 'L_jWHffIx5E', title: 'Suggested Video 2', channel: 'Another Channel', views: '800K views' },
];

const SuggestedVideos = () => {
  return (
    <div>
      {videos.map((video) => (
        <div key={video.id} className="flex mb-4 cursor-pointer">
          <img
            src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
            alt="thumbnail"
            className="w-40 h-24 rounded"
          />
          <div className="ml-3">
            <h4 className="text-sm font-bold">{video.title}</h4>
            <p className="text-xs text-gray-600">{video.channel}</p>
            <p className="text-xs text-gray-600">{video.views}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SuggestedVideos;
