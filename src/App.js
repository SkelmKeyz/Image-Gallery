import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Search from './components/Search';
import ImageGallery from './components/ImageGallery';

function App() {
  const [word, setWord] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // start loading
    try {
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${word}&client_id=oTzn3h0EG1s-vs_kYLMIWep3NERScoDrN6jREH2OYLs`
      );
      const data = await response.json();
      setImages(data.results);
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setLoading(false); // stop loading
    }
  };

  return (
    <div>
      <Header title="Image Engine Gallery" />
      <Search word={word} setWord={setWord} handleSubmit={handleSearchSubmit} />

      {loading && (
        <div className="text-center mt-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {!loading && images.length === 0 && (
        <p className="text-center mt-4">No results found. Try another keyword!</p>
      )}

      {!loading && images.length > 0 && <ImageGallery images={images} />}
    </div>
  );
}

export default App;



