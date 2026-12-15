// Sirve la web estática y, para el subdominio actividadses.padillabernaldez.com,
// la carpeta public/actividadses/ como si fuera la raíz de ese subdominio.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname.startsWith('actividadses.')) {
      url.pathname = '/actividadses' + url.pathname;
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
