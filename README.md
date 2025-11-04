# CKEditor5 Quartz Plugins

Provides CKEditor5 plugins for Quartz components with a modern development environment.

## 🚀 Tech Stack

- **CKEditor 5** v47.1.0 (LTS Edition)
- **Vite** v7.1.12
- **TypeScript** v5.7.2
- **Node.js** 20.19+ / 22.12+ (required)

## ✨ Features

- 🎨 Modern, responsive development UI with dark mode support
- 🔌 Custom Quartz web components integration (qz-link, qz-icon, qz-tooltip)
- 📦 Dual compilation modes (modern ESM + legacy UMD for Drupal)
- 🛠️ Live development environment with hot reload
- 📖 Interactive component showcase with code examples

## Compilation Modes

This repo is able to compile the same code for two kind of targets:

* `npm run build` - Generates modern ESM plugins that can be used in any project
* `npm run build:legacy` - Generates UMD version required by Drupal/CKEditor5. Uses the same source code but imports are handled differently

## Development Environment

* `npm run dev` - Start development server at http://localhost:5173/
  - Features a modern sandbox with **dark mode toggle**
  - Interactive editor for testing plugins in real-time
  - Side-by-side component showcase with code examples
  - Responsive design with professional UI/UX

## Testing Compiled Plugins

* [dist-index-bundle.html](dist-index-bundle.html) - Test compiled plugins as a bundle (run `npm run build` first)
* [dist-index-individual-plugins.html](dist-index-individual-plugins.html) - Test compiled plugins individually (run `npm run build` first)

## More details about Drupal and "DLL" (legacy)
Drupal still uses DLL way to compile plugins. 

This is the reason you have two ways to compile the plugins. `npm run build:legacy` will generate `dist/ckeditor5-qz-bundle.js.umd.cjs` which is compatible with Drupal.

For managing the different imports (DLL requires import of CKEditor modules from a different place than the normal CKEditor) you can use the `ckeditor-imports` dir. Inside of it you have dll and standard. You will just need to add any import missing at `/dll/index.ts` and done. 

