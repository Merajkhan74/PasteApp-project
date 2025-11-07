import { createSlice } from '@reduxjs/toolkit'
// import toast from 'react-hot-toast';
import toast from 'react-hot-toast';


const initialState={
  paste: localStorage.getItem('pastes')
  ? JSON.parse(localStorage.getItem("pastes"))
  :[]   //empty error 
}

export const PasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    AddToPastes: (state,action) => {
      const paste = action.payload;
      state.paste.push(paste)  
    //   state.paste.puch(paste);
      localStorage.setItem("pastes", JSON.stringify(state.paste));
      
      
    },
    UpdateToPastes: (state,action) => {
      const paste =action.payload;
      const index= state.paste.findIndex((item)=>
        item._id===paste._id)
        if(index>=0){
          state.paste[index] = paste;
      localStorage.setItem("pastes", JSON.stringify(state.paste));
        // toast.success("Paste Updated");
          toast.success("Paste Update ")
         
      }
    },
    ResetAllPastes: (state, action)=> {
      state.paste=[];
      localStorage.removeItem("pastes");
     
    },
   RemoveFromPaste: (state, action) => {
  const pasteId = action.payload;

  
  // const updatedPastes = state.paste.filter((item) => item._id !== pasteId);
     const updatedPastes = state.paste.filter(
    (item) => item && item._id && item._id !== pasteId
  );
  // Update state and localStorage
   state.paste = updatedPastes;
  localStorage.setItem("pastes", JSON.stringify(updatedPastes));

  toast.success("Paste deleted successfully");
},

  },
})

// Action creators are generated for each case reducer function
export const { AddToPastes,  UpdateToPastes, ResetAllPastes, RemoveFromPaste } = PasteSlice.actions

export default PasteSlice.reducer