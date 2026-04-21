import OfferCard from './components/offerCard.jsx';
import { creditOffers } from './offers.js';

function HomeOffer (){
    return (
        <>
        <div className='cardContainer'>
            <div className='cards'>
      {creditOffers.map((offer) => ( <OfferCard offer={offer} key={offer.id}/>
            ))}
            </div>
            <div className='details'>

            </div>
        </div>
        
            </>
        

    );
}
export default HomeOffer