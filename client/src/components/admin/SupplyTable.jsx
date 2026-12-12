import { Fragment } from 'react';
import { STATUS } from '../../utils/statusInfo.js';

// The panel's detail view: every supply item of ONE school.
function SupplyTable({ school, detail, loading, error, onBack }) {
  const status = detail ? (STATUS[detail.status] ? detail.status : 'nodata') : null;

  return (
    <>
      <div className="panel-head">
        <button className="back-btn" onClick={onBack}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          All schools
        </button>

        <h4>{school ? school.name : 'School'}</h4>
        {school && <p>{school.district}, {school.state}</p>}

        {status && (
          <div className="detail-status">
            <span className={`status-chip ${status}`}>{STATUS[status].label}</span>
            {detail.hasData && (
              <span className="detail-sub">
                {detail.shortageCount === 0
                  ? 'All items meet the minimum'
                  : `${detail.shortageCount} of ${detail.totalItems} items below minimum`}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="panel-body">
        {loading && <p className="panel-empty">Loading supplies...</p>}
        {error && <p className="panel-empty error-text">{error}</p>}
        {detail && !detail.hasData && (
          <p className="panel-empty">No supply data has been added for this school yet.</p>
        )}

        {detail && detail.hasData && (
          <table className="supply-table">
            <thead>
              <tr>
                <th>Item</th>
                <th className="num">Available</th>
                <th className="num">Minimum</th>
                <th className="num">Level</th>
              </tr>
            </thead>
            <tbody>
              {detail.categories.map((category) => (
                <Fragment key={category.key}>
                  <tr className="cat-row">
                    <th colSpan={4}>{category.label}</th>
                  </tr>
                  {category.items.map((item) => (
                    <tr key={item.key}>
                      <td>
                        <span className="item-name">{item.name}</span>
                        <span className="item-unit">{item.unit}</span>
                      </td>
                      <td className="num">{item.quantity.toLocaleString('en-IN')}</td>
                      <td className="num">{item.minQuantity.toLocaleString('en-IN')}</td>
                      <td className="num">
                        <span className={`level-chip ${item.state}`}>{item.percent}%</span>
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default SupplyTable;