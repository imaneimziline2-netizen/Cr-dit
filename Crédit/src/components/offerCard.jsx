import Daitals from "./Daitals";

export default function OfferCard({ offer }) {
    return (
        <div className="card">
            <img src="bank.png" alt="" className="j" />

            <h3 className="bankName">{offer.provider}</h3>

            <div className="tauxFixe">
                <span className="rate">{offer.taux} %</span>
                <span className="label">Taux fixe</span>
            </div>

            <div className="detail">
                <div className="row">
                    <p>Montant Total</p>
                    <p className="bold">{offer.montonTotal} $</p>
                </div>

                <div className="row">
                    <p>Durée Annuelle</p>
                    <p className="bold">{offer.duréeAnnuelle} ans</p>
                </div>
            </div>

            {/* 🔥 هنا الحل */}
            <details>
                <summary className="btnSelect">
                    VOIR LES DÉTAILS
                </summary>

                <Daitals offer={offer} />
            </details>
        </div>
    );
}