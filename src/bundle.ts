import QzLink from "./plugins/QzLink/Plugin";
import QzIcons from "./plugins/QzIcons/Plugin";
import QzTooltip from "./plugins/QzTooltip/Plugin";
import EnhancedLink from "./plugins/enhancedLink/enhancedLink";

// Import custom webcomponents (replaces Quartz dependency)
import './webcomponents/qz-link';
import './webcomponents/qz-tooltip';
import './webcomponents/qz-icon';

export {
    QzLink,
    QzIcons,
    QzTooltip,
    EnhancedLink
}

// Export webcomponents
export { default as QzLinkElement } from './webcomponents/qz-link';
export { default as QzTooltipElement } from './webcomponents/qz-tooltip';
export { default as QzIconElement } from './webcomponents/qz-icon';