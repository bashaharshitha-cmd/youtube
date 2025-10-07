
import React from 'react'
import Head from './assets/components/Head'
import Body from './assets/components/Body'
import { createBrowserRouter } from 'react-router-dom';
import { RouterProvider } from 'react-router-dom';
import MainContainer from './assets/components/MainContainer';
import Warchpage from  './assets/components/Warchpage'

const appRouter=createBrowserRouter([{
  path:'/',
  element:<Body/> ,
  children:[{ 
    path:'/', 
    element:<MainContainer/>,
      
},{
  path:'watch',
  element:<Warchpage/>
}]   
}]);

function App() {
  return (
    <div>
      <Head/>
      <RouterProvider router={appRouter}/>
    </div>
  );
};

export default App;
