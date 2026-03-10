export default function ConfirmDialog({ onConfirm, onCancel }) {
  return (
    <div className="modal">
      <div className="modal-box">
        <h3>Are you sure you want to delete?</h3>

        <div className="modal-actions">
          <button onClick={onConfirm} className="delete-btn">
            Delete
          </button>

          <button onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
