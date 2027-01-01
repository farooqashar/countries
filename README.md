# Countries Site

This is a simple site built using React and GraphQL to allow a user to view information about different countries and query on a country for information as well.

## Cloning and running locally

Use Node.js 20.19+ on Node 20, 22.13+ on Node 22, or Node 24 or newer.

```sh
git clone https://github.com/farooqashar/countries.git
cd countries
npm ci
npm start
```

Open [http://localhost:3000/](http://localhost:3000/).

**Viewing Information on All Countries**

![Viewing Information on All Countries](https://raw.githubusercontent.com/farooqashar/countries/readme_images/public/all.png)

**Querying Information of a Country**

![Querying Information of a Country](https://raw.githubusercontent.com/farooqashar/countries/readme_images/public/one.png)

## Available Scripts

- `npm start`: run the Vite development server with live updates.
- `npm test`: run the Vitest suite once.
- `npm run build`: generate the production site in `build/`.
- `npm run preview`: serve the production build locally for verification.

When serving the production build, configure the host to serve `index.html` for client-side routes such as `/query`.
