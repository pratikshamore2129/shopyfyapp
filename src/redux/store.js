import { configureStore } from "@reduxjs/toolkit";
import cartSysystem from "./slice"

const store=configureStore({
    reducer:{
        cart:cartSysystem
    }
})

export default store