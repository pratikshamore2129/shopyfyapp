import React, { useEffect, useState } from 'react'

export default function Category() {

         const [api,setApi]= useState([])
           
        
                    const fetchApi=async()=>{
        
                        const response = await fetch("https://dummyjson.com/products/categories")
        
                        const data = await response.json()
        
                        setApi(data)
                        
        
                        
                        
        
                        
        
                    }
        
        
                    useEffect(()=>{
                        fetchApi()
        
                    },[])

                    const sendCategory=(props)=>{

                        
                       console.log("Selected category:", props);

                    }


  return (
    <div className='container'><h2>Category</h2>

            <div className="container">

                    <div className="row">
                      {
                        api.map((props)=>{
                            return(
                                  <div className="container col-12 col-sm-12 col-md-6 col-lg-3 col-xl-3  border m-2 p-2" style={{ width: '300px'}}>
                            <h4>{props.name}</h4>
                             <div  onClick={()=>{sendCategory(props)}}>View Product</div>       
                                
                        </div>
                            )
                        })

                      }
                    </div>

            </div>
    </div>
  )
}
