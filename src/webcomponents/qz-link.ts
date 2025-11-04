/**
 * QzLink Web Component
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

const template = document.createElement('template')
template.innerHTML = `
  <style>
    :host {
      display: inline-block;
    }

    a {
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    /* Regular link styles */
    a:not(.button) {
      color: #0066cc;
      text-decoration: underline;
    }

    a:not(.button):hover {
      color: #0052a3;
    }

    /* Button base styles */
    a.button {
      display: inline-block;
      padding: 8px 16px;
      background-color: #0066cc;
      color: white;
      border-radius: 4px;
      border: 2px solid #0066cc;
      font-weight: 500;
      text-align: center;
    }

    a.button:hover {
      background-color: #0052a3;
      border-color: #0052a3;
    }

    /* Outline button styles */
    a.button.outline {
      background-color: transparent;
      color: #0066cc;
      border: 2px solid #0066cc;
    }

    a.button.outline:hover {
      background-color: #0066cc;
      color: white;
    }

    /* Size variants */
    a.button.large {
      padding: 12px 24px;
      font-size: 1.1em;
    }

    a.button.huge {
      padding: 16px 32px;
      font-size: 1.25em;
    }
  </style>
  <a part="link">
    <slot></slot>
  </a>
`

class QzLinkElement extends HTMLElement {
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
if (!customElements.get('qz-link')) {
  customElements.define('qz-link', QzLinkElement)
}

export default QzLinkElement
