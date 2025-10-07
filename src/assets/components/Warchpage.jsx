import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { closeMenu } from '../utils/navSlice';
import { useSearchParams } from 'react-router';
import Vedioactions from './Vedioactions';
import CommentBox from './CommentBox';
import SuggestedVideos from './SuggestedVideos';
import LiveChat from './LiveChat';

const Warchpage = () => {
  const [searchParams]=useSearchParams('v');
  console.log(searchParams.get('v'));

  const dispatch=useDispatch();
  useEffect(()=>{
      dispatch(closeMenu() );
  },[]);
  return (
    <div className=' flex gap-5 px-5'>
       <div className="flex flex-col w-[800px] gap-4">
      <iframe
       width="800"
        height="400" 
        src={"https://www.youtube.com/embed/"+ searchParams.get('v')}
        title="YouTube video player" 
        frameBorder="0"
         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
         referrerPolicy="strict-origin-when-cross-origin" 
         allowFullScreen></iframe>
          
         <Vedioactions/>
         
        <CommentBox />
        </div>
        <div className="flex flex-col w-[350px] gap-4 ">
          <LiveChat/>
        <SuggestedVideos />
      </div>
    </div>
  ); 
};

export default Warchpage;