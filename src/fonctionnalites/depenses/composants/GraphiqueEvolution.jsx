// GraphiqueEvolution.jsx - graphique d'évolution des dépenses dans
// le temps.
import { Bar } from 'react-chartjs-2';

import { formaterJourCourt } from '../../../utilitaires/format-date.js';
import { COULEURS_CATEGORIES } from '../configuration-graphiques.js';   // remplace l'import seul
import '../configuration-graphiques.js';

function GraphiqueEvolution({ parJour }) {
  const donnees = {
    labels: parJour.map((ligne) => formaterJourCourt(ligne.jour)),
    datasets: [
      {
        label: 'Dépenses ($)',
        data: parJour.map((ligne) => ligne.totalCents / 100),
        backgroundColor: COULEURS_CATEGORIES[0],
      },
    ],
  };

  const options = {
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } },
  };

  return (
    <section className="carte">
      <h2>Dépenses par jour</h2>
      <Bar data={donnees} options={options} role="img" aria-label="Dépenses de chaque jour de la période" />
    </section>
  );
}

export default GraphiqueEvolution;
