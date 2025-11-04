/**
 * WcTooltip Web Component
 * A custom tooltip element with trigger slot and positioning
 *
 * Attributes:
 * - position: 'top' | 'bottom' - tooltip position relative to trigger
 * - behavior: Optional behavior modifier
 * - bg-color: Optional background color
 *
 * Slots:
 * - trigger: Element that triggers the tooltip on hover
 * - default: Tooltip content
 */

// Import styles
import styles from './styles/wc-tooltip.css?inline'

const template = document.createElement('template')
template.innerHTML = `
  <style>${styles}</style>
  <div class="tooltip-container">
    <div class="tooltip-content" part="tooltip">
      <slot></slot>
    </div>
    <div class="tooltip-trigger" part="trigger">
      <slot name="trigger"></slot>
    </div>
  </div>
`

class WcTooltipElement extends HTMLElement {
  private _tooltipContent: HTMLElement | null = null

  static get observedAttributes() {
    return ['position', 'behavior', 'bg-color']
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot!.appendChild(template.content.cloneNode(true))
    this._tooltipContent = this.shadowRoot!.querySelector('.tooltip-content')
  }

  connectedCallback() {
    this._updateTooltip()
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    if (oldValue !== newValue) {
      this._updateTooltip()
    }
  }

  private _updateTooltip() {
    if (!this._tooltipContent) return

    // Set position
    const position = this.getAttribute('position') || 'top'
    this._tooltipContent.className = 'tooltip-content ' + position

    // Set background color if provided
    const bgColor = this.getAttribute('bg-color')
    if (bgColor) {
      this._tooltipContent.style.backgroundColor = bgColor
    }
  }

  // Getter and setter for position
  get position(): string {
    return this.getAttribute('position') || 'top'
  }

  set position(value: string) {
    this.setAttribute('position', value)
  }
}

// Register the custom element
if (!customElements.get('wc-tooltip')) {
  customElements.define('wc-tooltip', WcTooltipElement)
}

export default WcTooltipElement
