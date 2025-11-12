import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { addcart } from '../redux/slice'


export default function Products() {
  const navigate = useNavigate();

  const [api, setApi] = useState([]);
  const [filterapi, setfilterApi] = useState(api);

  const fetchApi = async () => {
    const response = await fetch("https://dummyjson.com/products");

    const data = await response.json();

    setApi(data.products);
    setfilterApi(data.products);

    console.log(data.products);
  };

  useEffect(() => {
    fetchApi();
  }, []);

  // filter

  const sendCategoory = (categories) => {
    if (categories == "All") {
      setfilterApi(api);
    } else {
      const newData = api.filter((value) => value.category == categories);

      setfilterApi(newData);
    }
  };

  const sendData = (props) => {
    navigate(`/productDetail/${props.id}`);
  };

    const sendProduct=(props)=>{

      dispatchEvent (addcart(props))
                

     }

  return (
    <>
      <h2>All Products</h2>

      <div className="container">
        <div
          className="btn btn-primary"
          onClick={() => {
            sendCategoory("All");
          }}>
          All
        </div>
        <div
          className="btn btn-primary"
          onClick={() => {
            sendCategoory("beauty");
          }}>
          beauty
        </div>
        <div
          className="btn btn-primary"
          onClick={() => {
            sendCategoory("fragrances");
          }}>
          fragrances
        </div>
        <div
          className="btn btn-primary"
          onClick={() => {
            sendCategoory("furniture");
          }}>
          furniture
        </div>
        <div
          className="btn btn-primary"
          onClick={() => {
            sendCategoory("groceries");
          }}>
          groceries
        </div>
        <div
          className="btn btn-primary"
          onClick={() => {
            sendCategoory("home-decoration");
          }}>
          home-decoration
        </div>-
      </div>

      <div className="container-fluid">
        <div className="row">
          {filterapi.map((props) => {
            return (
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src={props.thumbnail}
                  className="card-img-top"
                  alt="..."
                  onClick={() => {
                    sendData(props);
                  }}
                />
                <div className="card-body">
                  <h5 className="card-title">{props.title}</h5>
                  <p className="card-text">{props.description}</p>
                  <p className="card-text">price:${props.price}</p>
                  <button className='btn btn-primary' onClick={()=>{sendProduct(props)}} >Add to Cart</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
