# test_website

Whisker Feast landing page, built with Vite, React and Tailwind CSS.

## Develop

```sh
npm i
npm run dev        # http://localhost:5173
```

## Build and test

```sh
npm run build      # outputs dist/
npx playwright install chromium   # first time only
npm test           # builds, serves dist/ on :8607 and runs Playwright
```

## Run with Docker

```sh
docker build -t test-website .
docker run --rm -d -p 8080:80 --name test-website test-website
BASE_URL=http://localhost:8080 npx playwright test
docker stop test-website
```

If port 8080 is taken, map another port and set `BASE_URL` to match.
