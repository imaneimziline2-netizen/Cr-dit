function Daitals({ offer}) {
    console.log(offer);
    
    function calculateDetails() {
        const p = offer.montonTotal;
        const duree = offer.duréeAnnuelle;

        const r = offer.taux / 100;
        const months = duree * 12;

        const totalPaid = p * Math.pow(1 + r, duree);

        const monthlyRate = offer.taux / 100 / 12;

        const monthlyPaid =
            (p * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));

        let capital = p;
        let details = [];

        for (let year = 1; year <= duree; year++) {
            const interest = capital * r;
            const paid = capital + interest;

            details.push({
                year: year,
                capital: capital,
                interest: interest,
                paid: paid,
            });

            capital = paid;
        }

        return {
            totalPaid: totalPaid.toFixed(2),
            totalMonths: months,
            monthlyPaid: monthlyPaid.toFixed(2),
            details: details,
        };
    }
    const result = calculateDetails();
    return (
        <>
            <div className="info">
                <p>Monton Total :{offer.montonTotal}$</p>
                <div>
                    <p><span>Taux : </span>{offer.taux}% </p>
                    <p><span> Durée Annuelle : </span>{offer.duréeAnnuelle} </p>
                    <p><span>Montant total payé : </span>{result.totalPaid}$</p>
                    <p><span>Nombre de mois : </span>{result.totalMonths}</p>
                    <p><span>Mensualité : </span>{result.monthlyPaid}$</p>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Year</th>
                            <th>Capital</th>
                            <th>Interest</th>
                            <th>Paid</th>
                        </tr>
                    </thead>
                    <tbody>
                        {result.details.map((item) => (
                            <tr key={item.year}>
                                <td>{item.year}</td>
                                <td>{item.capital.toFixed(2)}</td>
                                <td>{item.interest.toFixed(2)}</td>
                                <td>{item.paid.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default Daitals;
