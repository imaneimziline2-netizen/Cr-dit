export default function OfferCard({ offer }) {
    console.log(offer);

    return (
        <>
            <div key={offer.id} className="card">
                <img src="bank.png" alt="" className="j" />
                <h3 className="bankName">{offer.provider}</h3>
                <div className="tauxFixe">
                    <span className="rate">{offer.taux}</span>
                    <span className="label">Taux fixe</span>
                </div>
                <div className="detail">
                    <div className="row">
                        <p> Montant Total </p>
                        <p className="bold"> {offer.montonTotal}</p>
                    </div>
                    <div className="row">
                        <p> Mensualités estimées </p>
                        <p className="bold"> {offer.mensualités} </p>
                    </div>
                </div>

                <button className="btnSelect">VOIR LES DÉTAILS</button>
            </div>
        </>
    );
}
