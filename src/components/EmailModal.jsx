export default function EmailModal({ onSubmit, onClose }) {
  let email = "";

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-80">
        <h2 className="text-lg font-medium mb-4">
          Enter your email
        </h2>

        <input
          type="email"
          placeholder="you@example.com"
          onChange={(e) => (email = e.target.value)}
          className="border p-2 w-full rounded mb-4"
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm">
            Cancel
          </button>
          <button
            onClick={() => onSubmit(email)}
            className="px-4 py-2 bg-black text-white text-sm rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
