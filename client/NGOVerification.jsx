
import { useState } from 'react';
import './NGOVerification.css';

const demoNGOs = [
  {
    id: 'NGO-1024',
    name: 'Helping Hands Foundation',
    location: 'Bengaluru, Karnataka',
    registrationType: 'Section 8 Company',
    registrationNumber: 'DEMO-CIN-1024',
    darpanId: 'Not provided',
    status: 'Pending',
    documents: ['Registration Certificate', 'PAN Document']
  },
  {
    id: 'NGO-1025',
    name: 'Green Earth Initiative',
    location: 'Mysuru, Karnataka',
    registrationType: 'Trust',
    registrationNumber: 'DEMO-TRUST-1025',
    darpanId: 'Not provided',
    status: 'Pending',
    documents: ['Trust Deed', 'PAN Document']
  },
  {
    id: 'NGO-1026',
    name: 'Education For All',
    location: 'Bengaluru, Karnataka',
    registrationType: 'Society',
    registrationNumber: 'DEMO-SOC-1026',
    darpanId: 'Not provided',
    status: 'Pending',
    documents: ['Society Registration Certificate']
  }
];

function NGOVerification() {
  const [ngos, setNgos] = useState(demoNGOs);
  const [selectedNGO, setSelectedNGO] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [remarks, setRemarks] = useState('');

  function updateStatus(id, status) {
    setNgos(previous =>
      previous.map(ngo =>
        ngo.id === id
          ? { ...ngo, status, remarks }
          : ngo
      )
    );

    setSelectedNGO(null);
    setRemarks('');
  }

  const filteredNGOs = ngos.filter(ngo => {
    const matchesSearch =
      ngo.name.toLowerCase().includes(search.toLowerCase()) ||
      ngo.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || ngo.status === filter;

    return matchesSearch && matchesFilter;
  });

  const total = ngos.length;
  const verified = ngos.filter(n => n.status === 'Verified').length;
  const pending = ngos.filter(n => n.status === 'Pending').length;
  const rejected = ngos.filter(n => n.status === 'Rejected').length;

  return (
    <div className="ngo-verification">

      <div className="ngo-heading">
        <div>
          <h2>NGO Verification Centre</h2>
          <p>Review NGO registration details and documents.</p>
        </div>

        <span className="ngo-shield">🛡️ Verification Portal</span>
      </div>

      {/* SUMMARY CARDS */}
      <div className="ngo-stats">

        <div className="ngo-stat">
          <span>Total NGOs</span>
          <h2>{total}</h2>
        </div>

        <div className="ngo-stat verified">
          <span>Verified</span>
          <h2>{verified}</h2>
        </div>

        <div className="ngo-stat pending">
          <span>Pending Review</span>
          <h2>{pending}</h2>
        </div>

        <div className="ngo-stat rejected">
          <span>Rejected</span>
          <h2>{rejected}</h2>
        </div>

      </div>

      {/* SEARCH AND FILTER */}
      <div className="ngo-toolbar">
        <input
          type="text"
          placeholder="Search NGO name or ID..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="All">All NGOs</option>
          <option value="Pending">Pending</option>
          <option value="Verified">Verified</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* NGO LIST */}
      <div className="ngo-list">

        {filteredNGOs.length === 0 && (
          <p className="ngo-empty">No NGOs found.</p>
        )}

        {filteredNGOs.map(ngo => (
          <div className="ngo-card" key={ngo.id}>

            <div className="ngo-card-info">
              <h3>{ngo.name}</h3>

              <p>{ngo.id} · {ngo.location}</p>

              <span className={`ngo-status ${ngo.status.toLowerCase()}`}>
                {ngo.status}
              </span>
            </div>

            <button
              className="ngo-review-btn"
              onClick={() => {
                setSelectedNGO(ngo);
                setRemarks('');
              }}
            >
              Review NGO →
            </button>

          </div>
        ))}

      </div>

      {/* REVIEW PANEL */}
      {selectedNGO && (
        <div className="ngo-review-panel">

          <div className="ngo-review-heading">
            <div>
              <h2>{selectedNGO.name}</h2>
              <p>{selectedNGO.id}</p>
            </div>

            <button
              onClick={() => setSelectedNGO(null)}
              className="ngo-close"
            >
              ✕
            </button>
          </div>

          <div className="ngo-details">

            <div>
              <label>Location</label>
              <p>{selectedNGO.location}</p>
            </div>

            <div>
              <label>Registration Type</label>
              <p>{selectedNGO.registrationType}</p>
            </div>

            <div>
              <label>Registration Number</label>
              <p>{selectedNGO.registrationNumber}</p>
            </div>

            <div>
              <label>NGO Darpan ID</label>
              <p>{selectedNGO.darpanId}</p>
            </div>

          </div>

          <h3>Submitted Documents</h3>

          <div className="ngo-documents">
            {selectedNGO.documents.map((doc, index) => (
              <div key={index} className="ngo-document">
                <span>📄 {doc}</span>
                <span>Submitted</span>
              </div>
            ))}
          </div>

          <p className="ngo-demo-note">
            Demo documents are placeholders. Actual uploaded files
            and official record checks must be connected before
            approving a real NGO.
          </p>

          <label>Admin Remarks</label>

          <textarea
            value={remarks}
            onChange={e => setRemarks(e.target.value)}
            placeholder="Enter verification observations..."
          />

          <div className="ngo-actions">

            <button
              className="ngo-approve"
              onClick={() => updateStatus(selectedNGO.id, 'Verified')}
            >
              Approve NGO
            </button>

            <button
              className="ngo-request"
              onClick={() => updateStatus(selectedNGO.id, 'Pending')}
            >
              Keep Pending
            </button>

            <button
              className="ngo-reject"
              onClick={() => updateStatus(selectedNGO.id, 'Rejected')}
            >
              Reject NGO
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default NGOVerification;
