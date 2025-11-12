import React from 'react';
import { FaSearch } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { MdDarkMode } from "react-icons/md";
import { Link } from 'react-router-dom';


export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-lg font-karla" id='Nav'>
      <div className="container-fluid" id='nav1'>
        <Link to="/" style={{textDecoration:'none'}}><a className="navbar-brand font-bold" href="#" style={{ fontSize: '34px', fontWeight: '650', paddingRight: '50px',textDecoration:'none' }}>Shopify</a></Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <form className="d-flex me-auto" role="search" style={{ backgroundColor: '#007ACC' }}>
            <input className="form-control me-2 " type="search" placeholder="Search for a product..." aria-label="Search"
              style={{ width: '470px', border: '3px solid #007ACC', borderRadius: '0' ,  outline: 'none',
              boxShadow: 'none',}} />
             <FaSearch style={{ width: '50px', fontSize: '35px', backgroundColor: '#007ACC', color: 'white', paddingTop: '10px', marginRight:'5px'}} />
          </form>

          <ul className="navbar-nav mb-2 mb-lg-0 px-5 d-flex align-items-center">
            <li className="nav-item">
              <Link className="nav-link active" to="/products" style={{ fontWeight: '500', fontSize: '22px' }}>Products</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/category" style={{ fontWeight: '500', fontSize: '22px' }}>Categories</Link>
            </li>
            <li className="nav-item">
              <IoMdContact style={{ fontSize: '34px', marginLeft: '20px' }} />
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" style={{ fontWeight: '500', fontSize: '22px' }}>Login</a>
            </li>
            <li className="nav-item">
              <FaCartShopping style={{ fontSize: '26px', marginLeft: '20px' }} />
            </li>
            <li className="nav-item">
              <MdDarkMode style={{ fontSize: '26px', marginLeft: '20px' }} />
            </li>
          </ul>
          
        </div>
      </div>
    </nav>
  );
}
