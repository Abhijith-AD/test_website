# test_website

## Run with Docker

```sh
docker build -t test-website .
docker run --rm -d -p 8080:80 --name test-website test-website
BASE_URL=http://localhost:8080 npx playwright test
docker stop test-website
```

If port 8080 is taken, map another port and set `BASE_URL` to match.
