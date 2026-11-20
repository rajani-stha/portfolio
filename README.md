# Rajani Shrestha | Portfolio

An interactive diary portfolio built with React (Create React App).

## Run it on your computer

    npm install
    npm start        # opens http://localhost:3000

## Where to change things

| What                                    | File                                  |
| --------------------------------------- | ------------------------------------- |
| All the text (name, sections, contacts) | `src/data/content.js`                 |
| Colours and fonts                       | `src/styles/tokens.css`               |
| Your photo                              | `src/assets/portrait.jpg`             |
| How strong the grain is                 | `src/components/Grain/Grain.css`      |
| Page title and link preview             | `public/index.html`                   |

## Put it online (Netlify)

1. Check it builds: `npm run build` (it creates a `build` folder).
2. Push the project to GitHub.
3. In Netlify: Add new site > Import from Git > pick the repository.
4. Build command: `npm run build`    Publish directory: `build`
5. Deploy. Then add your own domain under Domain management.

If the Netlify build fails only because of ESLint "warnings", set the build command to
`CI=false npm run build`, or fix the warnings shown in the log.
