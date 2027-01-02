import { useState, useEffect } from 'react';
import { authHeaders } from '../../utils/api.js';
import { STATUS } from '../../utils/statusInfo.js';
import SupplyItemsTable from '../SupplyItemsTable.jsx';
import ConfirmDialog from '../ConfirmDialog.jsx';

// Shows the supplies of the logged-in teacher's school, with a "Request supplies" button on every item.
function TeacherSupplies() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [requestItem, setRequestItem] = useState(null); // the item whose Request button was clicked

  // Download the school's supplies when this screen opens
  useEffect(() => {
    fetch('/api/teacher/school-supplies', { headers: authHeaders() })
      .then(async (res) => {
        const body = await res.json().catch(() => ({}));
        if (!res.ok) {
          const problem = new Error('request failed');
          problem.userMessage = body.error;
          throw problem;
        }
        setData(body);
      })
      .catch((err) => setError(err.userMessage || 'Could not load school supplies.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="supply-status">Loading school supplies...</p>;
  if (error) return <p className="supply-status error-text">{error}</p>;

  // The teacher has no "school" value in the database yet
  if (!data.assigned) {
    return (
      <div className="empty-card">
        <div className="empty-icon pink">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" />
          </svg>
        </div>
        <h4>No school assigned</h4>
        <p>Your account is not linked to a school yet. Please contact the administrator.</p>
      </div>
    );
  }

  const status = STATUS[data.status] ? data.status : 'nodata';

  return (
    <div className="supply-card">
      <div className="supply-card-head">
        <div>
          <h4>{data.school.name}</h4>
          <p>{data.school.district}, {data.school.state}</p>
        </div>
        <div className="supply-card-status">
          <span className={`status-chip ${status}`}>{STATUS[status].label}</span>
          {data.hasData && (
            <span className="detail-sub">
              {data.shortageCount === 0
                ? 'All items meet the minimum'
                : `${data.shortageCount} of ${data.totalItems} items below minimum`}
            </span>
          )}
        </div>
      </div>

      {!data.hasData ? (
        <p className="supply-status">No supply data has been added for your school yet.</p>
      ) : (
        <SupplyItemsTable categories={data.categories} onRequest={setRequestItem} />
      )}

      {/* Confirmation window. More request functions will be added later. */}
      {requestItem && (
        <ConfirmDialog
          title="Request supplies"
          message={`Do you want to request "${requestItem.name}" from the admin?`}
          detail={`Available: ${requestItem.quantity.toLocaleString('en-IN')} ${requestItem.unit} · Minimum: ${requestItem.minQuantity.toLocaleString('en-IN')} ${requestItem.unit}`}
          confirmText="Yes, request"
          cancelText="Cancel"
          onConfirm={() => setRequestItem(null)} // later: send the request to the admin here
          onCancel={() => setRequestItem(null)}
        />
      )}
    </div>
  );
}

export default TeacherSupplies;
