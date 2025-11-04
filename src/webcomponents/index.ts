/**
 * Custom WebComponents
 * These components replace the Quartz design system components
 * with standalone, custom implementations.
 */

export { default as QzLinkElement } from './qz-link'
export { default as QzTooltipElement } from './qz-tooltip'
export { default as QzIconElement } from './qz-icon'

/**
 * Register all custom elements
 * Call this function to register all webcomponents at once
 */
export function registerAllComponents() {
    // Components will auto-register when imported
    import('./qz-link')
    import('./qz-tooltip')
    import('./qz-icon')
}
