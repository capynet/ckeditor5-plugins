/**
 * QzIcon Web Component
 * A custom icon element that renders SVG icons
 *
 * Attributes:
 * - name: Icon name (required)
 * - height: '24' | '32' | '56' - icon height in pixels
 * - color: 'black' | 'white' | 'green' | 'red' | 'highlight' - icon color
 */

// Import all SVG icons
const icons = import.meta.glob('../plugins/QzIcons/assets/icons/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default'
})

// Create a map of icon name to SVG content
const iconMap = new Map<string, string>()
Object.entries(icons).forEach(([path, content]) => {
  // Extract icon name from path (e.g., '../assets/icons/Download.svg' -> 'download')
  const name = path.split('/').pop()?.replace('.svg', '').toLowerCase() || ''
  iconMap.set(name, content as string)
})

const template = document.createElement('template')
template.innerHTML = `
  <style>
    :host {
      display: inline-block;
      vertical-align: bottom;
      line-height: 0;
    }

    .icon-container {
      display: inline-block;
      line-height: 0;
    }

    svg {
      display: block;
      fill: currentColor;
    }

    /* Color variants */
    :host([color="black"]) {
      color: #000000;
    }

    :host([color="white"]) {
      color: #ffffff;
    }

    :host([color="green"]) {
      color: #00a651;
    }

    :host([color="red"]) {
      color: #e31b23;
    }

    :host([color="highlight"]) {
      color: #0066cc;
    }
  </style>
  <div class="icon-container" part="icon"></div>
`

class QzIconElement extends HTMLElement {
  private _container: HTMLElement | null = null

  static get observedAttributes() {
    return ['name', 'height', 'color']
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot!.appendChild(template.content.cloneNode(true))
    this._container = this.shadowRoot!.querySelector('.icon-container')
  }

  connectedCallback() {
    this._renderIcon()
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    if (oldValue !== newValue) {
      this._renderIcon()
    }
  }

  private _renderIcon() {
    if (!this._container) return

    const iconName = this.getAttribute('name')?.toLowerCase() || ''
    const height = this.getAttribute('height') || '24'
    const color = this.getAttribute('color') || 'black'

    // Clear previous content
    this._container.innerHTML = ''

    // Get SVG content
    let svgContent = iconMap.get(iconName)

    if (!svgContent) {
      // Try alternative naming conventions
      const alternativeNames = [
        iconName.replace(/-/g, '_'),
        iconName.replace(/_/g, '-'),
        iconName.charAt(0).toUpperCase() + iconName.slice(1),
        iconName.replace(/-([a-z])/g, (_, letter) => '_' + letter),
      ]

      for (const altName of alternativeNames) {
        svgContent = iconMap.get(altName.toLowerCase())
        if (svgContent) break
      }
    }

    if (svgContent) {
      // Create a temporary container to parse SVG
      const temp = document.createElement('div')
      temp.innerHTML = svgContent as string

      const svg = temp.querySelector('svg')
      if (svg) {
        // Set height and calculate width to maintain aspect ratio
        svg.setAttribute('height', height)
        svg.removeAttribute('width') // Let it scale proportionally
        svg.style.height = `${height}px`
        svg.style.width = 'auto'

        this._container.appendChild(svg)
      }
    } else {
      // Show placeholder if icon not found
      this._container.innerHTML = `<span style="display: inline-block; width: ${height}px; height: ${height}px; background: #ddd; border-radius: 2px;"></span>`
      console.warn(`Icon "${iconName}" not found`)
    }
  }

  // Getters and setters
  get name(): string {
    return this.getAttribute('name') || ''
  }

  set name(value: string) {
    this.setAttribute('name', value)
  }

  get height(): string {
    return this.getAttribute('height') || '24'
  }

  set height(value: string) {
    this.setAttribute('height', value)
  }

  get color(): string {
    return this.getAttribute('color') || 'black'
  }

  set color(value: string) {
    this.setAttribute('color', value)
  }
}

// Register the custom element
if (!customElements.get('qz-icon')) {
  customElements.define('qz-icon', QzIconElement)
}

export default QzIconElement
