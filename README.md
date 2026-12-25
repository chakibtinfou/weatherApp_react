# Weather App (React)

Français : Une application météo web développée avec React (`useState`), `fetch`, une feuille de style CSS (`weatherappstyle.css`) et l'API OpenWeatherMap. Elle permet de rechercher une ville pour afficher la température en temps réel (`°F` / `°C`), la description météo et un émoji adapté, avec gestion des champs vides, des erreurs HTTP et des problèmes de connexion. La clé API est chargée localement via `process.env.REACT_APP_OPENWEATHER_API_KEY` (dans un fichier `.env` ignoré par Git), sans pousser `node_modules/`. Pour la lancer : exécutez `npm install`, ajoutez votre clé dans `.env`, puis lancez `npm start`.


## Preview
![](./Screenshot1.png)

English:A web-based weather application built with React (`useState`), `fetch`, custom CSS (`weatherappstyle.css`), and the OpenWeatherMap API. Users can search by city name to view real-time temperature (`°F` / `°C`), weather description, and dynamic weather emojis, with handling for empty inputs, HTTP errors, and connection issues. The API key is read locally from `process.env.REACT_APP_OPENWEATHER_API_KEY` (via `.env`, excluded with `.gitignore`), and `node_modules/` is not committed. To run it: install dependencies with `npm install`, create a `.env` file with your key, and run `npm start`.




