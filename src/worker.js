const aliases = new Map([
  ['www.sarthi.fly', 'sarthi.fly'],
  ['www.icandobetter.tech', 'icandobetter.tech'],
]);

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    const apex = aliases.get(url.hostname);
    const doorway = ['/better', '/better/', '/better/index.html'].includes(url.pathname);
    if (apex || doorway) {
      if (apex) url.hostname = apex;
      if (doorway) url.pathname = '/';
      url.protocol = 'https:';
      return Response.redirect(url, 301);
    }
    // Both apex domains serve the same prerendered site, without a timer or host switch.
    return env.ASSETS.fetch(request);
  },
};
