// The panel's default view: names of all schools under this admin.
function SchoolList({ schools, loading, error, onSelect }) {
  return (
    <>
      <div className="panel-head">
        <div className="panel-title-row">
          <h4>Schools</h4>
          {!loading && !error && <span className="count-pill">{schools.length}</span>}
        </div>
        <p>Click a school, or a marker on the map, to see its supplies.</p>
      </div>

      <div className="panel-body">
        {loading && <p className="panel-empty">Loading schools...</p>}
        {error && <p className="panel-empty error-text">{error}</p>}
        {!loading && !error && schools.length === 0 && (
          <p className="panel-empty">No schools found for this admin yet.</p>
        )}

        <ul className="school-list">
          {schools.map((school) => (
            <li key={school.id}>
              <button className="school-row" onClick={() => onSelect(school.id)}>
                <span>{school.name}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default SchoolList;