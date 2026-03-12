interface Props {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  error?: string | null
  loading?: boolean
}

export default function ConfirmDeleteModal({
  open,
  onClose,
  onConfirm,
  error,
  loading
}: Props) {

  if (!open) return null

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white rounded-xl p-6 w-[350px]">

        <h3 className="text-lg font-semibold mb-2">
          Delete Employee
        </h3>

        <p className="text-gray-600 mb-4">
          Are you sure you want to delete this employee?
        </p>

        {error && (
          <p className="text-red-500 text-sm mb-3">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2">

          <button
            onClick={onClose}
            disabled={loading}
            className="border px-3 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="bg-red-600 text-white px-3 py-2 rounded disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>

    </div>

  )
}