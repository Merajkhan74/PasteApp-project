import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom';
import  { useState } from 'react';
import { RemoveFromPaste } from './PasteSlice';
import toast from 'react-hot-toast';

import copy from './image/copy 1.png';
import Edit from './image/Edit.png';
import view from './image/View.png';
import clear from './image/Delete.png';
import share from './image/Share.png';


// import copy from './assets/image/copy.png';
const Paste = () => {

  const { paste } = useSelector((state) => state.paste); 
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState(''); 


  const filterData = paste
  .filter((item) => item && item.title) // ensure item aur title exist karein
  .filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

 function handleDelete(pasteId) {
  dispatch(RemoveFromPaste(pasteId));
}

  return (
    <div>
      <div >
       <div >
  <input
    className="border p-2 rounded-md mt-4 mb-4  min-w-[550px] "
    type="text"
    placeholder="Search here"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
         
      </div>
    
      </div>
      {/* <div className='mt-2 border rounded-2xl'> */}
       <div className='flex flex-col gap-4'>
        {
          filterData.map((paste) => {
  return (
      //  tittle border yaha per ha 
    <div key={paste._id} className="border p-2 rounded-md shadow-sm max-w-[550px] place-content-center overflow-hidden  ">  
      <h3 className="font-bold  text-2xl">{paste.title}</h3>
      <div className="text-sm text-gray-300">
        <div className='  mt-2   '>{paste.content}  

            <div className='flex  gap-3 place-content-evenly '>  

            <button className='p-3 w-16 mt-3 border rounded-md text-white hover:bg-gray-700 '>
            <NavLink  className={'editbtn'} to={`/?pasteId=${paste?._id}` }  >
              <img src={Edit} alt="" className='h-8' /> </NavLink></button>

               {/* view btn  */}
              <button className='p-3 w-16 mt-3 border rounded-md  text-white hover:bg-gray-700 '>
            <NavLink  className={'viewbtn'} to={`/paste/${paste?._id}` }
          > <img src={view} alt="" className='h-8 place-content-center' /></NavLink></button>

            {/* copy button  */}
            <button className='p-2 w-16  mt-3 border rounded-md  text-white hover:bg-gray-700 '   onClick={()=> {navigator.clipboard.writeText(paste?.content)
              toast.success("copy ") }}>
                <img src={copy} alt="copy icon" className='h-8  place-content-center ' />
                 </button>
            
 
             

            {/* delte btn  */}
            <button
            className="p-2 w-16 mt-3 border rounded-md  text-white hover:bg-gray-700 "
            onClick={() => handleDelete(paste._id)}>
            <img src={clear} alt=""  className='h-8 place-content-center '/>
              </button>
                {/* share btn  */}
            <button onClick={() => {
            const shareLink = `${window.location.origin}/paste/${paste?._id}`;
            navigator.clipboard.writeText(shareLink);
            toast.success("Link copied! Share it with anyone.");}}
             className='p-3 w-16 mt-3 border rounded-md  text-white hover:bg-gray-700 '>
              
              <img src={share} alt="" className='h-8 place-content-center' />
              </button>
            </div>
            <div>
              {paste.createdAt}
            </div>
          </div>
          </div>
    </div>
  );
})
        }
      </div>
    </div>
  )
}

export default Paste
