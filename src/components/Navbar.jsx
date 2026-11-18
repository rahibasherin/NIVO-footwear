
import { useState } from "react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useSelector } from "react-redux";

import {
  Search,
  Heart,
  ShoppingBag,
  UserRound,
  ChevronDown,
  X
} from "lucide-react";

import "./Navbar.css";

function Navbar() {

  const [showSearch, setShowSearch] = useState(false);

  const [searchText, setSearchText] = useState("");

  const navigate = useNavigate();

  // Get wishlist products from Redux
  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  const handleSearch = (e) => {

    e.preventDefault();

    if (searchText.trim() !== "") {

      navigate(
        `/shop?search=${encodeURIComponent(searchText.trim())}`
      );

      setShowSearch(false);

      setSearchText("");

    }
  };

  return (

    <nav className="navbar">

      {/* Logo */}
      <div
        className="logo"
        onClick={() => navigate("/")}
      >
        NIVO
      </div>


      {/* Navigation Links */}
      <div className="nav-links">

        <NavLink to="/" end>
          Home
        </NavLink>


        {/* Shop Dropdown */}
        <div className="shop-dropdown">

          <NavLink to="/shop" className="shop-link">

            Shop <ChevronDown size={15} />

          </NavLink>

          <div className="dropdown-menu">

            <NavLink to="/men">Men</NavLink>

            <NavLink to="/women">Women</NavLink>

            <NavLink to="/unisex">Unisex</NavLink>

          </div>

        </div>


        <NavLink to="/about">
          About
        </NavLink>

        <NavLink to="/contact">
          Contact
        </NavLink>

      </div>


      {/* Navbar Icons */}
      <div className="nav-icons">

        {/* Search Icon */}
        <Search
          size={21}
          onClick={() => setShowSearch(!showSearch)}
        />


        {/* Wishlist Icon */}
        <div
          className="wishlist-icon"
          onClick={() => navigate("/wishlist")}
          title="Wishlist"
        >

          <Heart size={21} />

          {wishlistItems.length > 0 && (

            <span>
              {wishlistItems.length}
            </span>

          )}

        </div>


        <UserRound size={21}
        onClick={() => navigate("/profile")}
        title="My Profile"
        style={{ cursor: "pointer" }}
        />


        {/* Cart Icon */}
        <div className="cart-icon">

          <ShoppingBag size={21} />

          <span>0</span>

        </div>

      </div>


      {/* Search Box */}
      {showSearch && (

        <form
          className="navbar-search"
          onSubmit={handleSearch}
        >

          <Search size={20} />

          <input
            type="text"
            placeholder="Search products, brands, categories..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            autoFocus
          />

          <button type="submit">
            Search
          </button>

          <X
            size={20}
            className="close-search"
            onClick={() => {
              setShowSearch(false);
              setSearchText("");
            }}
          />

        </form>

      )}

    </nav>

  );
}

export default Navbar;