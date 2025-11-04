# CKEditor5 Custom WebComponents Plugins
Provides CKEditor5 plugins with custom webcomponents for links, tooltips, and icons.

## Custom WebComponents
This project includes standalone webcomponents that replace the previous Quartz dependency:
- **wc-link**: Custom link component with button styling options
- **wc-tooltip**: Tooltip component with positioning support
- **wc-icon**: SVG icon component with 108+ icons

The webcomponents are located in `src/webcomponents/` with separated CSS files for better maintainability, and are automatically bundled with the plugins.

## Compilation mode
This repo is able to compile the same code for two kind of targets:

* `npm run build` will generate the newest way to generate CKEditor plugins. They can be used basically on any project.  
* `npm run build:legacy` instead, generates a UMD version (Since Drupal/CKEditor5requires this compilation way). This build uses the same source code but "imports" are taken on a different way. What's important here is this compilation style is the one Drupal needs.  

## Showcase
* `npm run dev` http://localhost:5173/ if you want ot start developing. It offers a sandbox where you can add your new plugins and start developing it in detail.
* [dist-index-bundle.html](dist-index-bundle.html) (first run  `npm run build`) for checking the compiled plugins in action as a bundle.
* [dist-index-individual-plugins.html](dist-index-individual-plugins.html) (first run  `npm run build`) for checking the compiled plugins in action as independent plugins.

## More details about Drupal and "DLL" (legacy)
Drupal still uses DLL way to compile plugins. 

This is the reason you have two ways to compile the plugins. `npm run build:legacy` will generate `dist/ckeditor5-qz-bundle.js.umd.cjs` which is compatible with Drupal.

For managing the different imports (DLL requires import of CKEditor modules from a different place than the normal CKEditor) you can use the `ckeditor-imports` dir. Inside of it you have dll and standard. You will just need to add any import missing at `/dll/index.ts` and done.

## WebComponents API

### wc-link
```html
<wc-link href="https://example.com" title="Link title" target="_blank">
  Link text
</wc-link>

<!-- As button -->
<wc-link href="#" button>Button Link</wc-link>

<!-- As outline button -->
<wc-link href="#" button outline>Outline Button</wc-link>

<!-- With size -->
<wc-link href="#" button size="huge">Large Button</wc-link>
```

**Attributes:**
- `href`: URL destination
- `title`: Link title (tooltip)
- `button`: Boolean - style as button
- `outline`: Boolean - style as outline button
- `size`: 'normal' | 'large' | 'huge' - button size
- `target`: '_self' | '_blank' - link target

### wc-tooltip
```html
<wc-tooltip position="top">
  Tooltip content here
  <span slot="trigger">Hover me</span>
</wc-tooltip>
```

**Attributes:**
- `position`: 'top' | 'bottom' - tooltip position

**Slots:**
- `trigger`: Element that triggers the tooltip
- `default`: Tooltip content

### wc-icon
```html
<wc-icon name="download" height="24" color="black"></wc-icon>
```

**Attributes:**
- `name`: Icon name (required) - 108+ icons available
- `height`: '24' | '32' | '56' - icon height in pixels
- `color`: 'black' | 'white' | 'green' | 'red' | 'highlight' - icon color

## Architecture

The webcomponents follow a clean separation of concerns:
- **JavaScript** (`src/webcomponents/wc-*.ts`): Component logic and Shadow DOM
- **CSS** (`src/webcomponents/styles/wc-*.css`): Styles imported as inline stylesheets
- **Assets** (`src/plugins/QzIcons/assets/icons/`): SVG icon files

All components use Shadow DOM for encapsulation and are framework-agnostic.

