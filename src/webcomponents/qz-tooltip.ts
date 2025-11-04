/**
 * QzTooltip Web Component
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

const template = document.createElement('template')
template.innerHTML = `
  <style>
    :host {
      display: inline-block;
      position: relative;
    }

    .tooltip-container {
      display: inline-block;
      position: relative;
    }

    .tooltip-trigger {
      cursor: help;
      display: inline-block;
    }

    .tooltip-content {
      position: absolute;
      z-index: 1000;
      background-color: #333;
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 14px;
      line-height: 1.4;
      white-space: nowrap;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.2s ease, visibility 0.2s ease;
      pointer-events: none;
      left: 50%;
      transform: translateX(-50%);
      min-width: max-content;
      max-width: 300px;
      white-space: normal;
    }

    /* Position: Top */
    .tooltip-content.top {
      bottom: 100%;
      margin-bottom: 8px;
    }

    .tooltip-content.top::after {
      content: '';
      position: absolute;
      top: 100%;
      left: 50%;
      transform: translateX(-50%);
      border: 6px solid transparent;
      border-top-color: #333;
    }

    /* Position: Bottom */
    .tooltip-content.bottom {
      top: 100%;
      margin-top: 8px;
    }

    .tooltip-content.bottom::after {
      content: '';
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      border: 6px solid transparent;
      border-bottom-color: #333;
    }

    /* Show tooltip on hover */
    .tooltip-container:hover .tooltip-content {
      opacity: 1;
      visibility: visible;
    }
  </style>
  <div class="tooltip-container">
    <div class="tooltip-content" part="tooltip">
      <slot></slot>
    </div>
    <div class="tooltip-trigger" part="trigger">
      <slot name="trigger"></slot>
    </div>
  </div>
`

class QzTooltipElement extends HTMLElement {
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
if (!customElements.get('qz-tooltip')) {
  customElements.define('qz-tooltip', QzTooltipElement)
}

export default QzTooltipElement
