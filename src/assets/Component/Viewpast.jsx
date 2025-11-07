import React from 'react'
// import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom';
// import { AddToPastes, UpdateToPastes } from './PasteSlice';
// import toast from "react-hot-toast";
const Viewpast = () => {

  const {id}= useParams();

 const allPastes= useSelector((state)=> state.paste.paste)
 const paste = allPastes.find((p) => p._id === id);
  return (
     <div className="min-w-[450px]">
      <div className="flex flex-row gap-5 place-content-between">
        <input
          className="h-10 mt-2.5 rounded-md p-2 border focus:ring-white w-[60%]"
          type="text"
          placeholder="enter title here"
          value={paste.title}
          disabled
          onChange={(e) => paste.setTitle(e.target.value)}
        />

        {/* <button
          onClick={createPast}
          className="h-10 mt-2 mb-7 rounded-md p-2 border focus:ring-white"
        >
          {pasteId ? 'Update My Paste' : 'Create My Paste'}
        </button> */}
      </div>

      <div>
        <textarea
          className="mt-2 border rounded-md p-4 min-w-[450px]"
          placeholder="enter content"
          value={ paste.content}
          rows={10}
          disabled
          onChange={(e) => setValue(e.target.value)}
        ></textarea>
      </div>
    </div>
  )
}

export default Viewpast
