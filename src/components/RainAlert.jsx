function RainAlert({ probability, city }) {
  const percent = Math.round(probability * 100);
  const likely = probability >= 0.5;
  return <div className={`rain-alert ${likely ? "rain-alert--likely" : "rain-alert--clear"}`} role="status" aria-live="polite">
    <span aria-hidden="true">{likely ? "🌧️" : "🌤️"}</span>
    <div><strong>{likely ? `Rain likely soon in ${city} (${percent}%)` : "No significant rain expected soon"}</strong>
      <p>{likely ? "Consider carrying an umbrella or planning outdoor activities around the weather." : "Looks like a good window for your plans. Check back for updates."}</p></div>
  </div>;
}
export default RainAlert;