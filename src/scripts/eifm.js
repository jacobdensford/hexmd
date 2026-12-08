import { hexmapHtml } from './hexmapHtml.js';
import hexmapJson from '../data/hexmap.json' with {type: 'json'};

document.addEventListener("DOMContentLoaded", () => {
    hexmapHtml(hexmapJson);
});

const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");
const menuContents = document.getElementById("menu-contents");

menuButton.addEventListener("click", () => {
    menu.classList.toggle("visible");
    menuButton.classList.toggle("visible");
    menuContents.classList.toggle("visible");
    console.log("click!");
}); 
