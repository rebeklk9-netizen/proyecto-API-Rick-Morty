import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Estados para manejar los datos
  const [characters, setCharacters] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  // Función para obtener personajes de la API
  const fetchCharacters = () => {
    setLoading(true);
    
    // Llamada a la API con fetch
    let url = 'https://rickandmortyapi.com/api/character';
    
    // Si hay búsqueda, agregamos el nombre a la URL
    if (searchTerm) {
      url = url + '?name=' + searchTerm;
    }

    fetch(url)
      .then(response => response.json())
      .then(data => {
        setCharacters(data.results);
        setLoading(false);
      })
      .catch(error => {
        console.log('Error:', error);
        setCharacters([]);
        setLoading(false);
      });
  };

  // useEffect para cargar personajes al inicio
  useEffect(() => {
    fetchCharacters();
  }, []);

  // Función que se ejecuta al hacer clic en buscar
  const handleSearch = () => {
    fetchCharacters();
  };

  return (
    <div className="App">
      {/* Header */}
      <header>
        <h1>Rick and Morty</h1>
        <p>Catálogo de Personajes</p>
      </header>

      {/* Buscador */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar personaje..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Buscar</button>
      </div>

      {/* Loading */}
      {loading && <p className="loading">Cargando...</p>}

      {/* Lista de personajes */}
      <div className="characters-grid">
        {characters.map((character) => (
          <div key={character.id} className="card">
            <img src={character.image} alt={character.name} />
            <h2>{character.name}</h2>
            <p><strong>Estado:</strong> {character.status}</p>
            <p><strong>Especie:</strong> {character.species}</p>
            <p><strong>Género:</strong> {character.gender}</p>
            <p><strong>Origen:</strong> {character.origin.name}</p>
          </div>
        ))}
      </div>

      {/* Mensaje si no hay resultados */}
      {!loading && characters.length === 0 && (
        <p className="no-results">No se encontraron personajes</p>
      )}
    </div>
  );
}

export default App;
