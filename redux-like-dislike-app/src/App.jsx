import React from "react";
import { AiFillLike } from "react-icons/ai";
import { AiTwotoneDislike } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { incrementDislike, incrementLike } from "./redux/features/LikeDislike/LikeDislikeSlice";

function App() {
  const {likes,dislikes} = useSelector((state)=>state.LikeDislike)
  const dispatch = useDispatch()
  return (
    <div className="h-screen flex flex-col items-center justify-center container">
      <div className="rounded-md shadow-lg p-12 flex flex-col items-center">
        <div>
          <h3 className="text-3xl font-bold text-cyan-500">Like Dislike App</h3>
          <p className="text-xl font-bold">Likes : {likes}</p>
          <p className="text-xl font-bold">Dislikes : {dislikes}</p>
        </div>
        <div className="flex gap-3 mt-3 flex-wrap">
          <button
          onClick={()=> dispatch(incrementLike())}
          className="px-4 py-3 rounded-lg text-white font-bold bg-green-600">
            <AiFillLike />

          </button>
          <button 
          onClick={()=> dispatch(incrementDislike())}
          className="px-4 py-3 rounded-lg text-white font-bold bg-red-600">
            <AiTwotoneDislike />

          </button>
          
        </div>
      </div>
    </div>
  );
}

export default App;
