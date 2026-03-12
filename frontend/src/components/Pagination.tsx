interface Props {
  page: number
  total: number
  limit: number
  onPageChange: (page: number) => void
}

export default function Pagination({
  page,
  total,
  limit,
  onPageChange
}: Props) {

  const totalPages = Math.ceil(total / limit)

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (

    <div className="flex items-center justify-center gap-2 mt-6">

      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Prev
      </button>

      {pages.map((p) => (

        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`px-3 py-1 border rounded
            ${p === page
              ? "bg-blue-600 text-white"
              : "bg-white hover:bg-gray-100"
            }
          `}
        >
          {p}
        </button>

      ))}

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Next
      </button>

    </div>
  )
}
