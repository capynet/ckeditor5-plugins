/**
 * Custom WebComponents
 * These components are standalone, framework-agnostic web components
 * that can be used in any HTML context, including CKEditor.
 */

export { default as WcLinkElement } from './wc-link'
export { default as WcTooltipElement } from './wc-tooltip'
export { default as WcIconElement } from './wc-icon'

/**
 * Register all custom elements
 * Call this function to register all webcomponents at once
 */
export function registerAllComponents() {
    // Components will auto-register when imported
    import('./wc-link')
    import('./wc-tooltip')
    import('./wc-icon')
}
