function SearchBar({ city, setCity, getWeather, loading, onLocation }) {
  return (
    <form className="search-box" onSubmit={(event) => { event.preventDefault(); getWeather(); }}>
      <label className="sr-only" htmlFor="city-search">Search city</label>
      <input id="city-search" type="search" placeholder="Enter a city name…" value={city} onChange={(event) => setCity(event.target.value)} autoComplete="off" />
      <button type="submit" disabled={loading || !city.trim()}>{loading ? "Loading…" : "Check forecast"}</button>
      <button type="button" className="location-button" onClick={onLocation} disabled={loading}>◎ Use my location</button>
    </form>
  );
}
export default SearchBar;