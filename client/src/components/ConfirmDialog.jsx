import { useEffect } from 'react';
import { createPortal } from 'react-dom';

// A pop-up window that asks the user to confirm something.
// Closes with the Cancel button, the Escape key, or a click outside the window.
// It is drawn directly inside <body> (createPortal), so it always floats above the whole page.
function ConfirmDialog({ title, message, detail, confirmText = 'Confirm', cancelText = 'Cancel', onConfirm, onCancel }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onCancel();
    }
    window.addEventListener('keydown', handleKey);

    // stop the page behind the window from scrolling while it is open
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onCancel]);

  return createPortal(
    <div className="modal-backdrop" onClick={onCancel}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(e) => e.stopPropagation()} // clicks inside the window must not close it
      >
        <h4 id="confirm-title">{title}</h4>
        <p className="modal-message">{message}</p>
        {detail && <p className="modal-detail">{detail}</p>}

        <div className="modal-actions">
          <button className="modal-cancel" onClick={onCancel}>{cancelText}</button>
          <button className="modal-confirm" onClick={onConfirm} autoFocus>{confirmText}</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ConfirmDialog;