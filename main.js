import WrapNative from './WrapNative.js';

// Create our shared stylesheet:
const sheet = new CSSStyleSheet();
sheet.replaceSync('ce-native { display: contents; }')
document.adoptedStyleSheets.push(sheet)

customElements.define('wrap-native', WrapNative)