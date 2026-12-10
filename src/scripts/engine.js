import { hexmapHtml } from './hexmapHtml.js';
import hexflowerHtml from './hexflowerHtml.js';
import hexmapJson from '../data/hexmap.json' with {type: 'json'};
import { hexmapGenerator } from './generator.js';
import terrainTypes from '../data/terrain.json' with {type: 'json'};
import hexmapToHexmap from './hexmapToHexmap.js';
import outdoorSurvival from '../data/outdoor-survival.json' with {type: 'json'};


let allHexmaps = [];
if (localStorage.getItem("hexmaps")) {
    const hexmaps = JSON.parse(localStorage.getItem("hexmaps"));
    allHexmaps = [...hexmaps];
    const hexmap = hexmapToHexmap(hexmaps[0])
    placeHexmap(hexmap);
}

function placeHexmap(hexmap) {
    const [newHexmapHeader, newHexesInfo, hexmapTitle, cssProperty] = hexmapHtml(hexmap);
    const oldHexmapHeader = document.getElementById("hexmap-header");
    const oldHexesInfo = document.getElementById("hexes-info");
    const r = document.querySelector(':root');
    oldHexmapHeader.parentNode.replaceChild(newHexmapHeader, oldHexmapHeader);
    oldHexesInfo.parentNode.replaceChild(newHexesInfo, oldHexesInfo);
    r.style.setProperty(cssProperty[0], cssProperty[1]);
    document.title = hexmapTitle;
}

// Hexmap generator
const hexmapForm = document.getElementById("hexmap-form");
if (hexmapForm) {
hexmapForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const newHexmap = hexmapGenerator(
        document.getElementById("generate-terrain").value === "blank" ? terrainTypes.blank : terrainTypes.terrain,
        [document.getElementById("generate-columns").value - 1, 
        document.getElementById("generate-rows").value - 1],
        document.getElementById("generate-scale").value,
        document.getElementById("generate-name").value,
        document.getElementById("generate-description").value
    );
    placeHexmap(newHexmap);
    console.log([...allHexmaps, newHexmap.getHexmapObj()]);
    localStorage.setItem("hexmaps", JSON.stringify([...allHexmaps, newHexmap.getHexmapObj()]));
});
}

// Manage menu
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");
const menuContents = document.getElementById("menu-contents");
const newHexmapButton = document.getElementById("new-hexmap");
menuButton.addEventListener("click", () => {
    menu.classList.toggle("visible");
    menuButton.classList.toggle("visible");
    menuContents.classList.toggle("visible");
});
newHexmapButton.addEventListener("click", () => {
    localStorage.removeItem("hexmaps");
    location.reload;
});

// Set active hex info for highlighting and such
let activeHex;
window.addEventListener('hashchange', () => {
    if (activeHex) {
        activeHex.classList.remove("active");
    }
    activeHex = document.querySelector(location.hash);
    if (activeHex) {
        activeHex.classList.add("active");
    }
});

