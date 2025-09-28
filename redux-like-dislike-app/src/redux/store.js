import { configureStore } from "@reduxjs/toolkit"
import likeDislikeReducer from '../redux/features/LikeDislike/LikeDislikeSlice'
const store = configureStore({
    reducer:{
        LikeDislike : likeDislikeReducer
    }
})


export default store