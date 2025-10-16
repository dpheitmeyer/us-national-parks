# US National Parks

## How to run this example
This uses the NPS Developer API.  To get this to run yourself:
```
npm install
```
and then move `.env.sample` to `.env` and edit the 
contents of the to add a valid NPS API Key. 

## Things of note

Check out the `[code].astro` file as well as the `src/utils/parkData.js` file.  These two have the key parts of retrieving the parks data via the API and then formatting it in the structure that `getStaticPaths()` needs to return to Astro.

The basic list of states is in `src/data/states.json`.

## 🧞 Astro-related Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
