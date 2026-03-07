export async function blockAds(context) {

  const patterns = [
    '**/*google_vignette*',
    '**/*.doubleclick.net/**',
    '**/*.googlesyndication.com/**',
    '**/*.googleadservices.com/**',
    '**/*.taboola.com/**',
    '**/*.outbrain.com/**'
  ];

  for (const pattern of patterns) {
    await context.route(pattern, route => route.abort());
  }
}