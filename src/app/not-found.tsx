/* eslint-disable @next/next/no-html-link-for-pages -- Use document navigation for the static export. */
export default function NotFound() {
  return (
    <div className="shell page-content">
      <p className="eyebrow"><span aria-hidden="true">{'//'}</span> 404</p>
      <h1>Page not found</h1>
      <div className="actions"><a className="primary-action" href="/">Back to home</a></div>
    </div>
  )
}
