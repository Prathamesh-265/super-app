import React, { useEffect } from 'react'

export default function MovieModal({ movie, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#1a1a1a] rounded-2xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top: poster + key info */}
        <div className="flex gap-0">
          {hasPoster && (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-44 shrink-0 object-cover"
            />
          )}
          <div className="flex-1 p-6 bg-gradient-to-br from-[#2a2a3a] to-[#1a1a2a]">
            <h2 className="text-white text-xl font-bold mb-1">{movie.Title}</h2>
            <p className="text-gray-400 text-sm mb-4">{movie.Year} · {movie.Runtime}</p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.Genre?.split(', ').map((g) => (
                <span key={g} className="bg-white/10 text-white text-xs px-2 py-0.5 rounded-full">
                  {g}
                </span>
              ))}
            </div>

            {/* Rating */}
            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <div className="flex items-center gap-2 mb-2">
                <span className="text-yellow-400 text-sm">⭐</span>
                <span className="text-white font-semibold text-sm">{movie.imdbRating}</span>
                <span className="text-gray-500 text-xs">/ 10 IMDb</span>
              </div>
            )}

            {/* Director */}
            {movie.Director && movie.Director !== 'N/A' && (
              <p className="text-gray-400 text-xs">
                <span className="text-gray-500">Director: </span>{movie.Director}
              </p>
            )}
          </div>
        </div>

        {/* Bottom: plot + cast */}
        <div className="p-6 space-y-4">
          {movie.Plot && movie.Plot !== 'N/A' && (
            <div>
              <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-2">Plot</h4>
              <p className="text-gray-300 text-sm leading-relaxed">{movie.Plot}</p>
            </div>
          )}

          {movie.Actors && movie.Actors !== 'N/A' && (
            <div>
              <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-2">Cast</h4>
              <p className="text-gray-300 text-sm">{movie.Actors}</p>
            </div>
          )}

          {/* Ratings */}
          {movie.Ratings?.length > 0 && (
            <div>
              <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-2">Ratings</h4>
              <div className="flex flex-wrap gap-3">
                {movie.Ratings.map((r) => (
                  <div key={r.Source} className="bg-white/5 rounded-lg px-3 py-2">
                    <p className="text-white text-sm font-semibold">{r.Value}</p>
                    <p className="text-gray-500 text-xs">{r.Source}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={onClose}
            className="btn-green w-full py-2.5 text-sm font-semibold mt-2"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}