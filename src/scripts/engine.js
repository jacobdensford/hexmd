import hexmapHtml from './hexmap.js';
import hexmapJson from '../data/hexmap.json' with {type: 'json'};
import hexmapGenerator from './generator.js';
import terrainTypes from '../data/terrain.json' with {type: 'json'};

const newHexmap = hexmapGenerator([6,4], terrainTypes.terrain);

console.log(newHexmap);

document.addEventListener("DOMContentLoaded", () => {
    hexmapHtml(newHexmap);
});

