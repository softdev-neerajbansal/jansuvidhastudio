import { pathForId } from '../routes.js'

/**
 * A real <a href> (so search engines can follow it and users can open it in a
 * new tab) that switches pages in-app on a normal click.
 */
export default function Link({ to, onNavigate, children, ...rest }) {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    onNavigate(to)
    rest.onClick?.(e)
  }
  return <a href={pathForId(to)} {...rest} onClick={onClick}>{children}</a>
}
