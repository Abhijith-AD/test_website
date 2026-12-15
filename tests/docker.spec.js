const { test, expect } = require('@playwright/test');

// Container checks only make sense against the nginx image (BASE_URL set).
test.skip(!process.env.BASE_URL, 'BASE_URL not set; container checks skipped');

test('container serves the site via nginx', async ({ request }) => {
  const res = await request.get('/');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('text/html');
  expect(res.headers()['server']).toContain('nginx');
});

test('image contains only the site files', async ({ request }) => {
  for (const path of ['/package.json', '/tests/landing.spec.js', '/src/main.jsx']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
