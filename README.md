# CKEditor5 Custom WebComponents Plugins
Provides CKEditor5 plugins with custom webcomponents for links, tooltips, and icons.

## Custom WebComponents
This project includes standalone webcomponents that replace the previous Quartz dependency:
- **qz-link**: Custom link component with button styling options
- **qz-tooltip**: Tooltip component with positioning support
- **qz-icon**: SVG icon component with 108+ icons

The webcomponents are located in `src/webcomponents/` and are automatically bundled with the plugins.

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

### qz-link
```html
<qz-link href="https://example.com" title="Link title" target="_blank">
  Link text
</qz-link>

<!-- As button -->
<qz-link href="#" button>Button Link</qz-link>

<!-- As outline button -->
<qz-link href="#" button outline>Outline Button</qz-link>

<!-- With size -->
<qz-link href="#" button size="huge">Large Button</qz-link>
```

**Attributes:**
- `href`: URL destination
- `title`: Link title (tooltip)
- `button`: Boolean - style as button
- `outline`: Boolean - style as outline button
- `size`: 'normal' | 'large' | 'huge' - button size
- `target`: '_self' | '_blank' - link target

### qz-tooltip
```html
<qz-tooltip position="top">
  Tooltip content here
  <span slot="trigger">Hover me</span>
</qz-tooltip>
```

**Attributes:**
- `position`: 'top' | 'bottom' - tooltip position

**Slots:**
- `trigger`: Element that triggers the tooltip
- `default`: Tooltip content

### qz-icon
```html
<qz-icon name="download" height="24" color="black"></qz-icon>
```

**Attributes:**
- `name`: Icon name (required) - 108+ icons available
- `height`: '24' | '32' | '56' - icon height in pixels
- `color`: 'black' | 'white' | 'green' | 'red' | 'highlight' - icon color

