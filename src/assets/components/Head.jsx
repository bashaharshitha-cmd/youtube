import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { togggleMenu } from '../utils/navSlice';
import { YOUTUBE_SEARCH_API, YOUTUBE_VIDEOS_API } from '../utils/Constants'; // adjust path if needed


function Head() {
  
const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Fetch search suggestions
  const getSearchSuggestions = async (query) => {
    if (!query) {
      setSuggestions([]);
      return;
    }
    try {
      const response = await fetch(
        "https://corsproxy.io/?" +
        encodeURIComponent(
      `https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=en&gl=US&q=${query}`
    )
         
      );
      const json = await response.json();
      setSuggestions(json[1] ? json[1].slice(0, 10) : []);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      getSearchSuggestions(searchQuery.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);


 
  return (
    <div className='grid grid-flow-col p-4  m-2 shadow-lg'>
        <div  className='flex  col-span-1 ' >
            <img 
            className='h-8 cursor-pointer '
            onClick={()=>dispatch(togggleMenu())}
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAARVBMVEX///8jHyAgHB0MAAUOBQikpKQpJSadnZ309PUAAAAIAADZ2Nj8/Pyop6cYExXBwMAtKSpta2xpZ2draWpfXV7BwcGvrq77CGWbAAABG0lEQVR4nO3cwXKCMBQFUApFTQAVtf3/Ty3tsKhLZpKSxnP+4M57JCwyt2kAAAAAAAAAAAAAAADgFQ1TX4ZpyJJvvIXYlSGGecyQcI5v5Yi39AGHsHeqJyH9ovYljXAZ4qeEm9W/pc29pCHmOGma8R7iexky3RbLovbHMvR5bnwAAAAAAAAAANhkPJUhV77hcT2U4frI8mToI5zbUpzDJX3A06Hd+7neL22X/mHbpbDXl+mHeOz2DvUk9skT1j/D+r/DZYiVn6UvcB9+2/tnZpUrHgAAAAAAAAAAbDBMe5ftrXK17M619yZq2f1bGfpLp5JGmKWDtv6E9W9p/SfNz22xdxn7Kl/LbuW9+gAAAAAAAAAAAAAAAPCffAHLSDTi5JU+gwAAAABJRU5ErkJggg==" 
            alt="menu"/>
     
        
            <img  className='h-8 mx-2'
            src="data:image/png;base64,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"
            alt="logo"/>
            </div>
        
        <div className='col-span-10 px-10 relative'>
  <input
    type="text"
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    onFocus={() => setShowSuggestions(true)}
    onBlur={() => setTimeout(() => setShowSuggestions(false), 300)} // slightly longer
    className='w-1/2 border border-gray-400 p-2 rounded-l-full'
  />
  <button className='border border-gray-400 p-2 rounded-r-full bg-gray-100'>🔍</button>

  {showSuggestions && suggestions.length > 0 && (
    <ul className="absolute top-full left-0 bg-white border border-gray-300 w-full mt-1 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
      {suggestions.map((sug, index) => (
        <li
          key={index}
          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
          onMouseDown={() => setSearchQuery(sug)} // keep onMouseDown
        >
          🔍 {sug}
        </li>
      ))}
    </ul>
  )}
</div>

        <div>
            <img
             className='h-8' src="data:image/png;base64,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"
             alt="user"/>
        </div>
    </div>
  );
};

export default Head;