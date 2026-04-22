function Daitals({offer}) {
    const months= offer.duréeAnnuelle * 12;
    const Taux = offer.taux / 100;
    const monthlyRate = Taux /12 ;
    const totalPaid =(offer.montonTotal* monthlyRate) /(1 - Math.pow(1 + monthlyRate, -months));
    const mensualite = totalPaid / months

    return (
        <>
            <div></div>
        </>
    );
}

export default Daitals;
