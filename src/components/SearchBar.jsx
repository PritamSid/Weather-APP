function SearchBar({ city, setCity, onSearch, onUseLocation, loading, theme }) {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="search-bar mb-4">
      <div className="row gy-3">
        <div className="col-md-7">
          <div className="input-group">
            <span className="input-group-text border search-icon ">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-search" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zm-5.242 1.656a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
              </svg>
            </span>
            <input
              type="text"
              className="form-control form-control-lg search-input "
              placeholder="Enter city name"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="City name"
              disabled={loading}
            />
          </div>
        </div>
        <div className="col-md-5 d-flex gap-2">
          <button
            type="button"
            className="btn btn-primary flex-grow-1 search-btn"
            onClick={onSearch}
            disabled={loading}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search me-2" viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zm-5.242 1.656a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
            </svg>
            Search
          </button>
          <button
            type="button"
            className={`btn use-location-btn btn-outline-${theme === 'dark' ? 'light' : 'secondary'}`}
            onClick={onUseLocation}
            disabled={loading}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-geo-alt-fill me-2" viewBox="0 0 16 16">
              <path d="M8 0a5 5 0 0 0-5 5c0 4.418 5 11 5 11s5-6.582 5-11a5 5 0 0 0-5-5zm0 7.5A2.5 2.5 0 1 1 8 2.5a2.5 2.5 0 0 1 0 5z"/>
            </svg>
            Use My Location
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
