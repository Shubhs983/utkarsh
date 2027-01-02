import { Fragment } from 'react';

// Table of supply items, grouped by category.
// If "onRequest" is given, every row also gets a "Request" button (teacher portal).
function SupplyItemsTable({ categories, onRequest }) {
  const columns = onRequest ? 5 : 4;

  return (
    <div className="table-scroll">
      <table className="supply-table">
        <thead>
          <tr>
            <th>Item</th>
            <th className="num">Available</th>
            <th className="num">Minimum</th>
            <th className="num">Level</th>
            {onRequest && <th className="num">Action</th>}
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <Fragment key={category.key}>
              <tr className="cat-row">
                <th colSpan={columns}>{category.label}</th>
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
                  {onRequest && (
                    <td className="num">
                      <button
                        className="request-btn"
                        onClick={() => onRequest(item)}
                        aria-label={`Request ${item.name}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 2L11 13" />
                          <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                        Request
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SupplyItemsTable;