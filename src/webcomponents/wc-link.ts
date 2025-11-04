/**
 * WcLink Web Component
 * A custom link element that can be styled as a regular link or as a button
 *
 * Attributes:
 * - href: URL destination
 * - title: Link title (tooltip)
 * - button: Boolean - style as button
 * - outline: Boolean - style as outline button
 * - size: 'normal' | 'large' | 'huge' - button size
 * - target: '_self' | '_blank' - link target
 */

// Import styles
import styles from './styles/wc-link.css?inline'

const template = document.createElement('template')
template.innerHTML = `
  <style>${styles}</style>
  <a part="link">
    <slot></slot>
  </a>
`

class WcLinkElement extends HTMLElement {
  private _anchor: HTMLAnchorElement | null = null

  static get observedAttributes() {
    return ['href', 'title', 'button', 'outline', 'size', 'target']
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot!.appendChild(template.content.cloneNode(true))
    this._anchor = this.shadowRoot!.querySelector('a')
  }

  connectedCallback() {
    this._updateAnchor()
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    if (oldValue !== newValue) {
      this._updateAnchor()
    }
  }

  private _updateAnchor() {
    if (!this._anchor) return

    // Set href and title
    const href = this.getAttribute('href') || '#'
    const title = this.getAttribute('title') || ''
    const target = this.getAttribute('target') || '_self'

    this._anchor.setAttribute('href', href)
    this._anchor.setAttribute('title', title)
    this._anchor.setAttribute('target', target)

    // Handle button styling
    const isButton = this.hasAttribute('button')
    const isOutline = this.hasAttribute('outline')
    const size = this.getAttribute('size') || 'normal'

    // Reset classes
    this._anchor.className = ''

    if (isButton) {
      this._anchor.classList.add('button')

      if (isOutline) {
        this._anchor.classList.add('outline')
      }

      if (size === 'large' || size === 'huge') {
        this._anchor.classList.add(size)
      }
    }
  }

  // Getters and setters for properties
  get href(): string {
    return this.getAttribute('href') || ''
  }

  set href(value: string) {
    this.setAttribute('href', value)
  }

  get target(): string {
    return this.getAttribute('target') || '_self'
  }

  set target(value: string) {
    this.setAttribute('target', value)
  }
}

// Register the custom element
if (!customElements.get('wc-link')) {
  customElements.define('wc-link', WcLinkElement)
}

export default WcLinkElement
