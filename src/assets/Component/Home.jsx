import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { AddToPastes, UpdateToPastes } from './PasteSlice';
import copy from './image/copy 1.png';

import toast from "react-hot-toast";
const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const pasteId = searchParams.get('pasteId');

  const allPastes= useSelector((state)=> state.paste.paste)


 useEffect(() => {
  if (pasteId) {
    const paste = allPastes.find((p) => p._id === pasteId);
    if (paste) {
      setTitle(paste.title);
      setValue(paste.content);
    }
  }
}, [pasteId ,allPastes]);
 


  function createPast() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(UpdateToPastes(paste)); // ✅ correct data
       toast.success("Paste Updated Successfully");
    } else {
      dispatch(AddToPastes(paste));
       toast.success("Paste Created Successfully");
    }

    // ✅ clear inputs after saving
    setTitle('');
    setValue('');
    setSearchParams({});
  }


  return (
    <div className="min-w-[450px]">
      <div className="flex flex-row gap-5 place-content-between">
        <input
          className="h-10 mt-2.5 rounded-md p-2 border focus:ring-white w-[60%] "
          type="text"
          placeholder="enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={createPast}
          className="h-10 mt-2 mb-7 rounded-md p-2 border focus:ring-white"
        >
          {pasteId ? 'Update My Paste' : 'Create My Paste'}
        </button>
      </div>

            
        
      <div>
        <textarea
          className=" border rounded-md p-4 min-w-[550px] "
          placeholder="enter content"
          value={value}
          rows={10}
          onChange={(e) => setValue(e.target.value)}
        ></textarea>
      </div>
    </div>
  );
};

export default Home;










