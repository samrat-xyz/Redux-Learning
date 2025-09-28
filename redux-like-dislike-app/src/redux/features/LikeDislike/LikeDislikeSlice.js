import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    likes : 0,
    dislikes : 0
}
const LikeDisLikeSlice = createSlice({
    name : 'LikeDislike',
    initialState,
    reducers:{
        incrementLike : (state)=>{
            state.likes += 1
        },
        incrementDislike : (state) =>{
            state.dislikes += 1
        }
    }
})

export const {incrementLike,incrementDislike} = LikeDisLikeSlice.actions
export default LikeDisLikeSlice.reducer