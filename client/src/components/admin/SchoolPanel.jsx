import { useState, useEffect } from 'react';
import { authHeaders } from '../../utils/api.js';
import SchoolList from './SchoolList.jsx';
import SupplyTable from './SupplyTable.jsx';

// The panel on the left of the map.
// Nothing selected -> list of schools.   A school selected -> its supply table.
function SchoolPanel({ schools, loading, error, selectedId, onSelect, onBack }) {
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');

  // Every time a different school is selected, download its supply details
  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      setDetailError('');
      return;
    }

    let cancelled = false; // ignore the answer if the user already picked another school
    setDetail(null);
    setDetailError('');
    setDetailLoading(true);

    fetch(`/api/admin/school-detail/${encodeURIComponent(selectedId)}`, { headers: authHeaders() })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => { if (!cancelled) setDetail(data); })
      .catch(() => { if (!cancelled) setDetailError('Could not load the supply details.'); })
      .finally(() => { if (!cancelled) setDetailLoading(false); });

    return () => { cancelled = true; };
  }, [selectedId]);

  return (
    <aside className="side-panel">
      {!selectedId ? (
        <SchoolList schools={schools} loading={loading} error={error} onSelect={onSelect} />
      ) : (
        <SupplyTable
          school={schools.find((s) => s.id === selectedId)}
          detail={detail}
          loading={detailLoading}
          error={detailError}
          onBack={onBack}
        />
      )}
    </aside>
  );
}

export default SchoolPanel;