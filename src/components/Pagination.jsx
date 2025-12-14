function Pagination({ currentPage, totalPages, pageSize = 5, onChangePage }) {
  if (totalPages <= 1) return null;

  const pageGroup = Math.ceil(currentPage / pageSize);
  const startPage = (pageGroup - 1) * pageSize + 1;
  const endPage = Math.min(pageGroup * pageSize, totalPages);

  return (
    <div className="flex justify-center items-center gap-4 mt-16 flex-wrap">
      <button
        disabled={startPage === 1}
        onClick={() => onChangePage(startPage - pageSize)}
        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
      >
        <i className="fa-solid fa-angle-left"></i>
      </button>

      {Array.from({ length: endPage - startPage + 1 }, (_, i) => {
        const page = startPage + i;
        return (
          <button
            key={page}
            onClick={() => onChangePage(page)}
            className={`px-3 py-1 rounded cursor-pointer ${
              page === currentPage
                ? "bg-blue-500 text-white pointer-events-none"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        disabled={endPage === totalPages}
        onClick={() => onChangePage(endPage + 1)}
        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
      >
        <i className="fa-solid fa-angle-right"></i>
      </button>
    </div>
  );
}

export default Pagination;
