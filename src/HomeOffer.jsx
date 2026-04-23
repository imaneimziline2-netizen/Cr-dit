import Daitals from "./components/Daitals.jsx";
import OfferCard from "./components/OfferCard.jsx";
import { creditOffers } from "./offers.js";

function HomeOffer() {
    const showDetails = (offer) => {
        const v = document.getElementById("details");
        console.log(offer);
    };

    return (
        <>
            <h1 className="title">
                <img src="/debit-card.png" alt="" id="logo" />
                Comparez vos opportunités
            </h1>
            <div className="cardContainer">
                <div className="cards">
                    {creditOffers.map((offer) => (
                        <>
                        <OfferCard
                            offer={offer}
                            key={offer.id}
                            show={showDetails}
                        />
             
                            </>
                    ))}
                </div>
            </div>
        </>
    );
    
}
export default HomeOffer;
//
