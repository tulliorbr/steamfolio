// Prefixa caminhos da pasta public/ com o baseURL do app
// (no GitHub Pages o site fica em /steamfolio/, e não na raiz).
export const useAsset = () => {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
  return (path: string) => (path.startsWith('/') ? `${base}${path}` : path)
}
