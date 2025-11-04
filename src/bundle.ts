import QzLink from "./plugins/QzLink/Plugin";
import QzIcons from "./plugins/QzIcons/Plugin";
import QzTooltip from "./plugins/QzTooltip/Plugin";
import EnhancedLink from "./plugins/enhancedLink/enhancedLink";

// Import custom webcomponents
import './webcomponents/wc-link';
import './webcomponents/wc-tooltip';
import './webcomponents/wc-icon';

export {
    QzLink,
    QzIcons,
    QzTooltip,
    EnhancedLink
}

// Export webcomponents
export { default as WcLinkElement } from './webcomponents/wc-link';
export { default as WcTooltipElement } from './webcomponents/wc-tooltip';
export { default as WcIconElement } from './webcomponents/wc-icon';