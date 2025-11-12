import React, { useEffect, useState } from 'react'
import { FaShippingFast } from "react-icons/fa";
import { FaDollarSign } from "react-icons/fa";
import { RiDiscountPercentFill } from "react-icons/ri";
import { MdOutlineSupportAgent } from "react-icons/md";

export default function Home() {

const [api, setApi]=useState([]);

const fetcheApi=async()=>
{
    const response=await fetch("https://dummyjson.com/products")
    const data=await response.json()
    setApi(data.products)
      console.log(data.products)
}

useEffect(()=>
{
     fetcheApi()
},[]);


return (
<>
   <div className="container-fluid" >

      <div class="row" id='hero'>
                      
                        <div class="col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 ">
                           <p class="text-black dark:text-white">Starting At <span class="font-bold">$999</span></p>
                           <h2 class="text-black font-bold text-4xl md:text-5xl dark:text-white">The best notebook collection 2024</h2>
                           <h3 class="text-2xl dark:text-white">Exclusive offer <span class="text-red-600"><b>-10%</b></span> off this week</h3>
                           <a data-test="hero-btn" class="inline-block  hover:text-white" style={{color:'black', textDecoration:'none'}} href="/product/6">Shop Now</a>
                        </div>
                    

                        <div class="col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6">
                             <img src="images/hero.webp" alt="hero" class="ml-auto"></img>
                        </div>
                        
       </div>
     </div>

         <div className="container-fluid " id="ser">
            <div className="row">
                     
           <div className="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3">
               

                <div className="card mt-4 mb-4" style={{border:'none', backgroundColor:'#ecf0f1 '}}>
              
                 <div className="card-body">
                  <h3 class="card-title"><FaShippingFast />Free Delivery</h3>
                <p className="card-text">Orders from all items</p>
                  
               </div>
              </div>

             </div>
            <div className="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3">
              
                  <div className="card   mt-4 mb-4" style={{border:'none', backgroundColor:'#ecf0f1 '}}>
              
                 <div className="card-body">
                  <h3 class="card-title"><FaDollarSign />Return & Refund</h3>
                <p className="card-text">Money back guarantee</p>
                  
               </div>
              </div>


            </div>
            <div className="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3">
                
                   
                  <div className="card  mt-4 mb-4" style={{border:'none',backgroundColor:'#ecf0f1 '}}>
              
                 <div className="card-body">
                  <h3 class="card-title"><RiDiscountPercentFill />Member Discount</h3>
                <p className="card-text">On order over $99</p>
                  
               </div>
              </div>

            </div>
           <div className="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3">
             
                 <div className="card  mt-4 mb-4" style={{border:'none', backgroundColor:'#ecf0f1 '}}>
              
                 <div className="card-body">
                  <h3 class="card-title"><MdOutlineSupportAgent />Support 24/7</h3>
                <p className="card-text">Contact us 24 hours a day</p>
                  
                 </div>
                 </div>

            </div>
         </div>
</div>
  
  <div className="container-fluid" id="heading">
    <div class="row">
          <div className='col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12'>
            <h1>Trending Products</h1>
          </div>


    </div>
  </div>
  <div className="container-fluid">
    <div className="row">
     {/* <div className='col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3'>

     </div>
      <div className='col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3'>
      
     </div>
      <div className='col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3'>
      
     </div>
      <div className='col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3'>
      
     </div> */}

   {
     api.map((props) =>
     {
      return(
          <div className="card" style={{width: '18rem'}}>
        <img src={props.thumbnail} className="card-img-top" alt="img" />
       <div className="card-body">
        <h5 className="card-title">{props.title}</h5>
        <p className="card-text">{props.description}</p>
       <a href="#" className="btn btn-primary">${props.price}</a>
     </div>
     </div>)
     })
    }

   
    </div>
  </div>
</>
  )
}
