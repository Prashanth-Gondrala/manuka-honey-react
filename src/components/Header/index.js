import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineAccountCircle } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { PiSuitcaseSimple } from "react-icons/pi";

import "./index.css";

const Header = () => (
  <div className="header-container">
    <button type="button" className="menu-button">
      <RxHamburgerMenu size={20} />
    </button>
    <button type="button" className="which-manuka-button">
      WHICH MANUKA IS FOR ME?
    </button>
    <ul className="nav-links-list">
      <li className="nav-link-item">Shop</li>
      <li className="nav-link-item">Explore</li>
    </ul>
    <img
      src="https://res.cloudinary.com/dlrtegnvk/image/upload/v1756578853/New_Zealand_Honey_Co._img1vr.png"
      alt="new zealand honey co"
      className="header-logo"
    />
    <ul className="nav-links-list">
      <li className="nav-link-item">About</li>
      <li className="nav-link-item">Rewards</li>
      <li className="nav-link-item">Contact</li>
    </ul>
    <div className="nav-icons">
      <button type="button" className="nav-button">
        <MdOutlineAccountCircle />
      </button>
      <button type="button" className="nav-button">
        <CiSearch />
      </button>
      <button type="button" className="nav-button">
        <PiSuitcaseSimple />
        <sup className="cart-qty">0</sup>
      </button>
    </div>
  </div>
);

export default Header;
