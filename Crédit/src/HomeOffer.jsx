import OfferCard from "./components/offerCard.jsx";
import { creditOffers } from "./offers.js";

function HomeOffer() {
    return (
        <>
            <h1 className="title">
                <img src="/debit-card.png" alt="" id="logo" />
                Comparez vos opportunités
            </h1>
            <div className="cardContainer">
                <div className="cards">
                    {creditOffers.map((offer) => (
                        <OfferCard offer={offer} key={offer.id} />
                    ))}
                </div>
                <div className="details" id="details">
                    {creditOffers.map((offer, ndx) => (
                        <p 
                        key={ndx}></p>
                    ))}
                </div>
            </div>
        </>
    );
}
export default HomeOffer;
