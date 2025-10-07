 import { createSlice } from "@reduxjs/toolkit";
 export const searchSlice=createSlice({
    name:"search",
    initialState:{

    },
    reducers:{
        chatResults:(state,actions)=>{
            state={...actions.payload, ...state}
            

        },
    },
 })

 export const {chatResults}=searchSlice.actions;
 export default searchSlice.reducer;