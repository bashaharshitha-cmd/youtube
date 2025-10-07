import { createSlice } from "@reduxjs/toolkit";

export const navSlice=createSlice({

    name:"nav",
    initialState:{
        isMenuOpen:true
    },
    reducers:{
        togggleMenu:(state)=>{
        state.isMenuOpen=!state.isMenuOpen;
        },
        closeMenu:(state)=>{
             state.isMenuOpen=false; 
        }
    },
})
export const{togggleMenu,closeMenu}=navSlice.actions;
export default navSlice.reducer;