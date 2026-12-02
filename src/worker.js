const BETTER_HOSTS = new Set(['icandobetter.tech', 'www.icandobetter.tech']);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    if (host === 'www.sarthi.fly') {
      url.protocol = 'https:';
      url.hostname = 'sarthi.fly';
      return Response.redirect(url.toString(), 301);
    }

    if (BETTER_HOSTS.has(host) && (url.pathname === '/' || url.pathname === '/index.html')) {
      const assetUrl = new URL(request.url);
      assetUrl.pathname = '/better/';
      return env.ASSETS.fetch(new Request(assetUrl, request));
    }

    return env.ASSETS.fetch(request);
  },
};
