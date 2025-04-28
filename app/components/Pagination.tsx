import { PaginationProps } from "../types/crypto";

export default function Pagination({ currentPage, totalPages, goToPage }: PaginationProps) {
  return (
    <div className="mt-8 flex justify-center items-center gap-2 flex-wrap">
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className={`cursor-pointer p-2 rounded-lg bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 text-white flex items-center gap-1 ${
          currentPage === 1
            ? "opacity-50 cursor-not-allowed"
            : "hover:bg-gradient-to-r hover:from-green-500/20 hover:to-purple-500/20 hover:scale-105"
        } transition-all duration-300`}
      >
        <span className="hidden sm:inline">Prev</span>
      </button>

      <div className="flex gap-1">
        {[...Array(totalPages)].map((_, idx) => {
          const page = idx + 1;
          const shouldShow =
            page === 1 ||
            page === totalPages ||
            page === currentPage ||
            Math.abs(page - currentPage) <= 1;
          const showEllipsis =
            (page === 2 && currentPage > 3) ||
            (page === totalPages - 1 && currentPage < totalPages - 2);

          if (!shouldShow && !showEllipsis) return null;

          if (showEllipsis) {
            return (
              <span key={`ellipsis-${page}`} className="px-3 py-1 text-gray-400">
                ...
              </span>
            );
          }

          return (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`cursor-pointer px-3 py-1 rounded-lg border border-gray-700/50 text-white ${
                currentPage === page
                  ? "bg-gradient-to-r from-green-500/50 to-purple-500/50 backdrop-blur-lg shadow-lg"
                  : "bg-gray-900/50 backdrop-blur-lg hover:bg-gradient-to-r hover:from-green-500/20 hover:to-purple-500/20 hover:scale-105"
              } transition-all duration-300`}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`cursor-pointer p-2 rounded-lg bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 text-white flex items-center gap-1 ${
          currentPage === totalPages
            ? "opacity-50 cursor-not-allowed"
            : "hover:bg-gradient-to-r hover:from-green-500/20 hover:to-purple-500/20 hover:scale-105"
        } transition-all duration-300`}
      >
        <span className="hidden sm:inline">Next</span>
      </button>
    </div>
  );
}
