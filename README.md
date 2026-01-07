# Rick and Morty - Aplicación de Gestión de Personajes

Aplicación web desarrollada con React para gestionar y visualizar personajes de la serie Rick and Morty utilizando la API pública.

## 🚀 Características

- **Búsqueda de personajes**: Campo de búsqueda para filtrar personajes por nombre
- **Listado de personajes**: Visualización en formato de cards con información detallada
- **Detalles completos**: Muestra nombre, estado, especie, género, origen y ubicación
- **Paginación**: Navegación entre diferentes páginas de resultados
- **Página de error**: Manejo de errores 404
- **Diseño responsive**: Adaptable a diferentes tamaños de pantalla

## 🛠️ Tecnologías utilizadas

- React 18.2
- React Hooks (useState, useEffect)
- Fetch API para llamadas HTTP
- CSS3 para estilos
- Rick and Morty API

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd "proyecto cursada final API"
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia la aplicación:
```bash
npm start
```

La aplicación se abrirá en [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── SearchBar.js       # Componente de búsqueda
│   ├── CharacterCard.js   # Card individual de personaje
│   ├── CharacterList.js   # Lista de personajes
│   ├── ErrorPage.js       # Página de error
│   └── Pagination.js      # Componente de paginación
├── App.js                 # Componente principal
├── App.css               # Estilos principales
└── index.js              # Punto de entrada

```

## 🎨 API utilizada

[Rick and Morty API](https://rickandmortyapi.com/)
- Endpoint principal: `https://rickandmortyapi.com/api/character`
- Búsqueda: `https://rickandmortyapi.com/api/character/?name={name}`
- Paginación: `https://rickandmortyapi.com/api/character/?page={page}`

## 👨‍💻 Desarrollo

Proyecto desarrollado como trabajo final del ciclo Front End.

## 📝 Licencia

MIT
