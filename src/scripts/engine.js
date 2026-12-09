import { hexmapHtml } from './hexmapHtml.js';
import hexflowerHtml from './hexflowerHtml.js';
import hexmapJson from '../data/hexmap.json' with {type: 'json'};
import { hexmapGenerator } from './generator.js';
import terrainTypes from '../data/terrain.json' with {type: 'json'};
import hexmapToHexmap from './hexmapToHexmap.js';

const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");
const menuContents = document.getElementById("menu-contents");
const hexmapNav = document.getElementById("hexmap-nav");

let activeHex;

let hexmap = document.getElementById("hexmap-map");

//const newHexmap = hexmapGenerator([6,4], terrainTypes.terrain);
const newHexmap = hexmapToHexmap(hexmapJson);

document.addEventListener("DOMContentLoaded", () => {
    hexmapHtml(newHexmap);
    hexmap = document.getElementById("hexmap-map");
});

menuButton.addEventListener("click", () => {
    menu.classList.toggle("visible");
    menuButton.classList.toggle("visible");
    menuContents.classList.toggle("visible");
});

window.addEventListener('hashchange', () => {
    if (activeHex) {
        activeHex.classList.remove("active");
    }
    activeHex = document.querySelector(location.hash);
    if (activeHex) {
        activeHex.classList.add("active");
    }
});

//window.addEventListener('hashchange',() => {
//    if (location.hash != "#top") {
//        const currentHexArr = location.hash.split('-')[2].split(',');
//        currentHexArr[0] = +currentHexArr[0];
//        currentHexArr[1] = +currentHexArr[1];
//        hexflowerHtml(currentHexArr, newHexmap);
//    } else {
//        const newHexmapNav = document.getElementById("hexmap-nav");
//        newHexmapNav.classList.remove('visible');
//    }
//});

//menu.addEventListener("click", () => {
//        menu.classList.toggle("visible");
//        menuContents.classList.toggle("visible");
//});
