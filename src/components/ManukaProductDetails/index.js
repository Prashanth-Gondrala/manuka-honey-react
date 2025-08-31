import { Component } from "react";
import Popup from "reactjs-popup";
import { v4 as uuidv4 } from "uuid";

import { AiOutlineExclamationCircle } from "react-icons/ai";
import { RiPokerHeartsFill } from "react-icons/ri";

import "./index.css";

const umfValuesList = [
  { id: uuidv4(), value: "5+" },
  { id: uuidv4(), value: "10+" },
  { id: uuidv4(), value: "15+" },
  { id: uuidv4(), value: "20+" },
  { id: uuidv4(), value: "24+" },
  { id: uuidv4(), value: "26+" },
  { id: uuidv4(), value: "30+" },
];

const mgoValuesList = [
  { id: uuidv4(), value: "263+" },
  { id: uuidv4(), value: "514+" },
  { id: uuidv4(), value: "829+" },
  { id: uuidv4(), value: "1122+" },
  { id: uuidv4(), value: "1282+" },
  { id: uuidv4(), value: "1450+" },
  { id: uuidv4(), value: "1620+" },
];

class ManukaProductDetails extends Component {
  state = {
    qty: 1,
    activeUmfValue: umfValuesList[3].id,
  };

  decreaseQty = () => {
    const { qty } = this.state;
    if (qty > 1) {
      this.setState((prevState) => ({ qty: prevState.qty - 1 }));
    }
  };

  increaseQty = () => {
    this.setState((prevState) => ({ qty: prevState.qty + 1 }));
  };

  render() {
    const { qty, activeUmfValue } = this.state;
    const { certificateImagesList, variantProductsImagesList } = this.props;
    return (
      <div className="manuka-product-details">
        <h1 className="manuka-heading">Manuka Honey</h1>
        <p className="manuka-heading-para">
          UMF<sup className="sup-name">TM</sup>
          <span className="span"> 24+</span>
        </p>
        <p className="manuka-heading-para">
          MGO
          <span className="span"> 1122+</span>
        </p>
        <Popup
          trigger={
            <button type="button" className="poup-button">
              <AiOutlineExclamationCircle className="exclamation-icon" />
              What is UMF and MGO?
            </button>
          }
        >
          <div className="popup-content-container">
            <div className="popup-content">
              <p className="popup-para">
                <span className="span-popup">UMF</span> is the strength and
                purity rating of Manuka Honey.
              </p>
              <ul className="popup-umf-mgo-values">
                {umfValuesList.map((eachUmfValue) => (
                  <button className="popup-umf-list-value" key={eachUmfValue.id}>
                    {eachUmfValue.value}
                  </button>
                ))}
              </ul>
              <p className="popup-para">
                The higher the number, the greater the potency and rarity of
                Makuna Honey.
              </p>
            </div>
            <div className="popup-content">
              <p className="popup-para">
                <span className="span-popup">MGO</span> is the key natural
                compound that gives Makuna honey its special antibacterial
                strength.
              </p>
              <ul className="popup-umf-mgo-values">
                {mgoValuesList.map((eachMgoValue) => (
                  <button className="popup-umf-list-value" key={eachMgoValue.id}>
                    {eachMgoValue.value}
                  </button>
                ))}
              </ul>
              <p className="popup-para">
                The higher the number, the higher the antibacterial properties
                in the honey.
              </p>
            </div>
          </div>
        </Popup>
        <div className="optimiser-review-container">
          <p className="optimiser">The Optimiser</p>
          <p className="review">
            <RiPokerHeartsFill className="heart-icon" />
            <RiPokerHeartsFill className="heart-icon" />
            <RiPokerHeartsFill className="heart-icon" />
            <RiPokerHeartsFill className="heart-icon" />
            <RiPokerHeartsFill className="heart-icon" />
            825 Reviews
          </p>
        </div>
        <p className="optimiser-description">
          For those times in life when quality comes first. This pure UMF™ 24+
          Manuka Honey is powerfully active, sourced from wild and rugged
          locations around Aotearoa New Zeland and great for almost all users.
          It has a full, delicious flavour and your body will love you for it.
        </p>
        <ul className="certificates-list">
          {certificateImagesList.map((eachCertificate) => (
            <li key={eachCertificate.id} className="certificate-item">
              <img
                src={eachCertificate.imageUrl}
                alt={eachCertificate.altText}
                className="certificate-image"
              />
            </li>
          ))}
        </ul>
        <div className="variants-container">
          <p className="variant-sizes-heading">SIZE (SELECT ONE)</p>
          <p className="variant-sizes-weight">Variant: 125g | 4.4oz</p>
        </div>
        <ul className="variant-products-list">
          {variantProductsImagesList.map((eachVariant) => (
            <li key={eachVariant.id} className="variant-product-item">
              <img
                src={eachVariant.imageUrl}
                alt={eachVariant.altText}
                className="variant-product-image"
              />
            </li>
          ))}
        </ul>
        <p className="payment-options-heading">PAYMENT OPTIONS (SELECT ONE)</p>
        <div className="payment-options-container">
          <div className="one-time-purchase-payment">
            <p className="one-time-purchase">One-time purchase</p>
            <p className="one-time-purchase">$55.88 USD</p>
          </div>
          <div className="subscription-payment">
            <p className="subscription">Subscribe & Save 20%</p>
            <p className="subscription">$44.70 USD</p>
          </div>
        </div>
        <p className="what-is-subscription">What is Subscription?</p>
        <p className="select-quantity-heading">SELECT QAUNTITY</p>
        <div className="quantity-and-add-to-cart-container">
          <div className="quantity-container">
            <button
              type="button"
              className="quantity-button"
              onClick={this.decreaseQty}
            >
              -
            </button>
            <p className="quantity-number">{qty}</p>
            <button
              type="button"
              className="quantity-button"
              onClick={this.increaseQty}
            >
              +
            </button>
          </div>
          <button type="button" className="add-to-cart-button">
            ADD TO CART
          </button>
        </div>
        <div className="combo-offers-container">
          <p className="combo-offers-heading">Beauty Bundle</p>
          <div className="combo-offers">
            <div className="combo-offer-Item-container">
              <img
                src="https://res.cloudinary.com/dlrtegnvk/image/upload/v1756631185/offer_image_1_okejpl.png"
                alt="offer1"
                className="offer-image"
              />
              <p className="item-specifications">UMF 20+</p>
              <p className="item-weight">250 gm</p>
            </div>
            <p className="plus-icon-text">+</p>
            <div className="combo-offer-Item-container">
              <img
                src="https://res.cloudinary.com/dlrtegnvk/image/upload/v1756631185/offer_image_2_jyjjsq.png"
                alt="offer2"
                className="offer-image"
              />
              <p className="item-specifications">UMF 24+</p>
              <p className="item-weight">250 gm</p>
            </div>
            <p className="plus-icon-text">+</p>
            <div className="combo-offer-Item-container">
              <img
                src="https://res.cloudinary.com/dlrtegnvk/image/upload/v1756631185/offer_image_3_kxljaa.png"
                alt="offer3"
                className="offer-image"
              />
            </div>
          </div>
          <div className="combo-price-container">
            <p className="combo-price">$149.64 USD</p>
            <p className="combo-discounted-price">$119.71 USD</p>
          </div>
          <button type="button" className="add-bundle-to-cart-button">
            ADD BUNDLE TO CART
          </button>
        </div>
        <div className="rewards-points-container">
          <img
            src="https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615458/Colourclub_Logo_sqdovn.png"
            alt="club-members"
            className="club-members-image"
          />
          <p className="club-members-para">
            Colorclub members earn upto
            <span className="club-members-para-points"> 55 points </span>
            reward points when buy this item. Sign up or log in
          </p>
        </div>
        <div className="delivery-and-delivery-time-container">
          <p className="delivery-and-delivery-time">
            DELIVERY <br />
            FREE DELIVERY <br />
            ON ORDERS ABOVE $30
          </p>
          <p className="delivery-and-delivery-time">
            ESTIMATED DELIVERY TIME <br />
            5-7 BUSINESS DAYS
          </p>
        </div>
        <hr className="horizontal-line" />
        <div className="pay-later-container">
          <p className="pay-later-heading">AFTER PAY</p>
          <p className="pay-later-para">
            or 4 intrest-free payments of $13.97 with{" "}
            <span className="dollar-symbol">$</span>
            <span className="after-pay"> AFTER PAY</span>{" "}
          </p>
        </div>
        <hr className="horizontal-line" />
        <div className="umf-scale-and-taste-profile-container">
          <h1 className="umf-scale-heading">UMF™ SCALE</h1>
          <ul className="umf-values-list">
            {umfValuesList.map((eachValue) => (
              <button
                key={eachValue.id}
                className={
                  activeUmfValue === eachValue.id
                    ? "active-umf-button umf-value"
                    : "umf-value"
                }
                type="button"
              >
                UMF™ {eachValue.value}
              </button>
            ))}
          </ul>
          <h1 className="taste-profile-heading">TASTE PROFILE</h1>
          <input type="range" className="umf-scale" />

          <div className="intense-container">
            <p className="intense-heading">Clean & Intese</p>
            <p className="intense-heading">Bold & Intense</p>
          </div>
        </div>
      </div>
    );
  }
}
export default ManukaProductDetails;
