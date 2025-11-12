import { createSlice } from "@reduxjs/toolkit";



const cartSysystem = createSlice({
     
    name:"cart",
    initialState:{
    cartitem:[]
    },
    reducers:{
        addcart(state,action)
        {
            state.cartitem.push(action.payload);
        },

        removecart(state,action){

            state.pop(action.payload);
            
        }
    }

}
)

export default cartSysystem.reducer
 export const {addcart,removecart} = cartSysystem.actions