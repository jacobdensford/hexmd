import { hexmapHtml } from './hexmap.js';
import hexmapJson from '../data/hexmap.json' with {type: 'json'};

document.addEventListener("DOMContentLoaded", () => {
    hexmapHtml(hexmapJson);
});

