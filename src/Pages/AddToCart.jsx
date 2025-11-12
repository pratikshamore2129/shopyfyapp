
import { useSelector } from "react-redux";
export default function AddToCart() {


    const {cartitem}= useSelector((state)=>state.cart)




  
  return (
    <div>
      <div className="container mt-5">
        <h1>Your Cart</h1>
        <div>
          {cartitem.map((item) => (
            <div key={item.id} className="card mb-3">
              <div className="card-body d-flex justify-content-between align-items-center">
                <div>

                  <h5>{item.title}</h5>
                  <p>category:{item.category}</p>
                  <p>Price: ${item.price}</p>
                </div>
                <div>
                  <button className="btn btn-sm btn-outline-secondary mx-1" > - </button>
                  <span>{item.quantity}</span>
                  <button className="btn btn-sm btn-outline-secondary mx-1" > + </button>
                </div>
                <button className="btn btn-sm btn-danger">Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <h4>
            Total Price: $
            {cartitem.map((item) => item.price * item.quantity).join(" + ")}
          </h4>
        </div>
      </div>
    </div>
  );
}
