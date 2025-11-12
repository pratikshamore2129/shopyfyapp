import React, { useEffect, useState } from 'react'


import { useParams } from 'react-router-dom'


export default function ProductDetailPage() {

    const {id}=useParams()
    

    const [singleData,setSingleData] = useState({})

   
     const fetchApi=async()=>{

                const response = await fetch(`https://dummyjson.com/products/${id}`)

                const data = await response.json()

              setSingleData(data)

              console.log(data)

            }

            

            useEffect(()=>{
                fetchApi()

            },[])

  return (
<>
    <div className="container">
            <div className='row'>
              <div className='col-12 col-sm-12 col-md-12 col-lg-4 col-xl-4'>
                <img src={singleData.thumbnail} alt="" />
                
              </div>
              <div className='col-12 col-sm-12 col-md-12 col-lg-4 col-xl-4'>
                <h3>{singleData.title}</h3>
                <p>Rating: {singleData.rating}</p>
                <p>Price: {singleData.price}</p>
                <table class="table table-borderless">
                <tr>
                  <th>Brand</th>
                  <td>{singleData.brand}</td>
                </tr>
                <tr>
                  <th>Category</th>
                  <td>{singleData.category}</td>
                </tr>
                <tr>
                  <th>Stock</th>
                  <td>{singleData.stock}</td>
                </tr>	

                </table>
                <h4>About the Product</h4>
                  
                <p>{singleData.description}</p>

                <a href="#" className="btn btn-primary">Add to Cart</a>
              </div>

              <div className='col-12 col-sm-12 col-md-12 col-lg-4 col-xl-4'>
                <h3>Reviews</h3>
                <h4></h4>
              </div>


              

            </div>
            </div>
    <hr></hr>

    <div className='container'>
        <h1>Simillar Products</h1>
        
    </div>
</>
  )
}
