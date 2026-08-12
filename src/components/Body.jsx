import React, { useState } from 'react'

function Body() {
  const [movieName, setMovieName] = useState('')
  const [movie, setMovie] = useState(null)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!movieName.trim()) return

    setMovie(null)
    setError('')

    try {
      // Search movie by title to get IMDB ID
      const searchResponse = await fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=f28eabc0`)
      const searchData = await searchResponse.json()

      if (searchData.Response === 'True' && searchData.Search && searchData.Search.length > 0) {
        const imdbId = searchData.Search[0].imdbID
        
        // Fetch detailed movie by IMDB ID
        const detailResponse = await fetch(`https://www.omdbapi.com/?i=${imdbId}&apikey=f28eabc0`)
        const detailData = await detailResponse.json()
        
        if (detailData.Response === 'True') {
          setMovie(detailData)
        } else {
          setError('Movie not found')
        }
      } else {
        setError('Movie not found')
      }
    } catch (err) {
      console.error(err)
      setError('Movie not found')
    }
  }

  return (
    <div className="min-vh-100" style={{ backgroundColor: '#ffffff', color: '#000000' }}>
      
      <style>
        {`
          .movie-search-input::placeholder {
            color: rgba(255, 255, 255, 0.65) !important;
            opacity: 1 !important;
          }
        `}
      </style>

      {/* Navigation */}
      <nav className="navbar navbar-dark bg-black border-bottom py-3" style={{ backgroundColor: '#000000', borderBottom: '1px solid #ffffff' }}>
        <div className="container-fluid d-flex align-items-center justify-content-between px-md-4">
          <span className="navbar-brand fw-bold text-uppercase text-white mb-0 h1 fs-4" style={{ letterSpacing: '1.5px', color: '#ffffff' }}>
            MOVIE SEARCH APP
          </span>
          
          <form onSubmit={handleSearch} className="d-flex align-items-center justify-content-center flex-grow-1 mx-3" style={{ maxWidth: '500px' }}>
            <input 
              type="text" 
              className="form-control rounded-0 text-light movie-search-input"
              style={{
                backgroundColor: '#000000',
                color: '#ffffff',
                borderColor: '#ffffff',
                borderRadius: '0px',
                boxShadow: 'none'
              }}
              placeholder="Search movie by title..."
              value={movieName}
              onChange={(e) => setMovieName(e.target.value)}
            />
            <button 
              type="submit" 
              className="btn btn-outline-light rounded-0 ms-2 px-3 fw-bold"
              style={{ borderRadius: '0px', borderColor: '#ffffff', color: '#ffffff' }}
            >
              Search
            </button>
          </form>
          
          
          <div className="d-none d-lg-block" style={{ width: '180px' }}></div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container my-5 px-md-4">
        {error && (
          <div 
            className="alert border text-center rounded-0 my-5 py-4 mx-auto" 
            style={{ maxWidth: '600px', backgroundColor: '#ffffff', borderColor: '#000000', color: '#000000', borderRadius: '0px' }} 
            role="alert"
          >
            <h4 className="alert-heading fw-bold mb-0" style={{ fontSize: '1.25rem' }}>Movie Not Found</h4>
          </div>
        )}

        {movie && (
          <div className="mx-auto" style={{ maxWidth: '800px' }}>
            <div 
              className="border p-4 d-flex flex-column justify-content-between" 
              style={{ borderColor: '#000000', borderStyle: 'solid', borderWidth: '1px', backgroundColor: '#ffffff', borderRadius: '0px' }}
            >
              <div className="row g-4">
                {/* Poster */}
                <div className="col-md-5 text-center">
                  {movie.Poster && movie.Poster !== 'N/A' ? (
                    <img 
                      src={movie.Poster} 
                      alt={movie.Title} 
                      className="img-fluid border w-100"
                      style={{ maxHeight: '420px', objectFit: 'contain', borderColor: '#000000', borderStyle: 'solid', borderWidth: '1px' }}
                    />
                  ) : (
                    <div 
                      className="border d-flex align-items-center justify-content-center" 
                      style={{ height: '350px', backgroundColor: '#f8f9fa', borderColor: '#000000', borderStyle: 'solid', borderWidth: '1px' }}
                    >
                      <span style={{ color: 'rgba(0, 0, 0, 0.5)' }}>No Poster Available</span>
                    </div>
                  )}
                </div>
                
                {/* Detail of movie tile */}
                <div className="col-md-7">
                  <h1 className="fw-bold mb-3 text-uppercase" style={{ color: '#000000' }}>{movie.Title}</h1>
                  
                  <p className="mb-2" style={{ fontSize: '1rem', color: '#000000' }}>
                    <strong>Release Year:</strong> {movie.Year}
                  </p>
                  
                  {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                    <p className="mb-2" style={{ fontSize: '1rem', color: '#000000' }}>
                      <strong>Rating:</strong> {movie.imdbRating}/10
                    </p>
                  )}
                  
                  <div className="mt-4">
                    <h5 className="fw-bold mb-2 text-uppercase" style={{ color: '#000000', fontSize: '1rem' }}>Plot Summary</h5>
                    <p className="fs-6" style={{ lineHeight: '1.6', color: 'rgba(0, 0, 0, 0.8)' }}>{movie.Plot}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Body

