export default function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-80">
        <h2 className="text-lg font-medium mb-4">
          Overwrite existing data?
        </h2>

        <p className="text-sm text-gray-600 mb-4">
          Data already exists for this email.
        </p>

        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="px-4 py-2 text-sm">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white text-sm rounded"
          >
            Overwrite
          </button>
        </div>
      </div>
    </div>
  );
}
