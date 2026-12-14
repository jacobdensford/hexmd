import { hexmapHtml } from './hexmapHtml.js';
import hexmapJson from '../data/hexmap.json' with {type: 'json'};
import { hexmapGenerator } from './generator.js';
import terrainTypes from '../data/terrain.json' with {type: 'json'};
import hexmapToHexmap from './hexmapToHexmap.js';
import { editMode, submitEdit } from './editMode.js';

const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");
const menuContents = document.getElementById("menu-contents");
const newHexmapButton = document.getElementById("new-hexmap");
const downloadHexmapButton = document.getElementById("download-hexmap");
const uploadHexmapButton = document.getElementById("upload-hexmap-button");
const editModeToggle = document.getElementById("edit-mode-toggle");
const editDialog = document.getElementById("edit-dialog");

// ====== Setup ====== //
let editModeActive;
function isEditModeActive() {
    if (localStorage.getItem("editModeActive") 
        && localStorage.getItem("editModeActive") === "true") {
        editModeToggle.checked = true;
        editModeActive = true;
        toggleEditMode(editModeActive);
    } else {
        editModeActive = false;
        toggleEditMode(editModeActive);
    }
}
isEditModeActive();

let localHexmap = {}; // should be a hexmap object of class Hexmap
function getLocalHexmap() {
    if (localStorage.getItem("hexmap")) {
        localHexmap = hexmapToHexmap(
            JSON.parse(localStorage.getItem("hexmap"))
        );
        placeHexmap(localHexmap);
        isEditModeActive();
    }
}
getLocalHexmap();

function placeHexmap(hexmap) {
    const [newHexmapHeader, newHexesInfo, hexmapTitle, cssProperty] = hexmapHtml(hexmap);
    const oldHexmapHeader = document.getElementById("hexmap-header");
    const oldHexesInfo = document.getElementById("hexes-info");
    const r = document.querySelector(':root');
    oldHexmapHeader.parentNode.replaceChild(newHexmapHeader, oldHexmapHeader);
    oldHexesInfo.parentNode.replaceChild(newHexesInfo, oldHexesInfo);
    r.style.setProperty(cssProperty[0], cssProperty[1]);//TKTK Is this doing anything? Need to fix hex size
    document.title = hexmapTitle;
    isEditModeActive();
}

// ====== Hexmap generator ====== //
const hexmapForm = document.getElementById("hexmap-form");
if (hexmapForm) {
    hexmapForm.addEventListener("submit", (event) => {
        event.preventDefault();
        localHexmap = hexmapGenerator(
            document.getElementById("generate-terrain").value === "blank" ? terrainTypes.blank : terrainTypes.terrain,
            [document.getElementById("generate-columns").value, 
            document.getElementById("generate-rows").value],
            document.getElementById("generate-scale").value,
            document.getElementById("generate-name").value,
            document.getElementById("generate-description").value
        );
        placeHexmap(localHexmap);
        localStorage.setItem("hexmap", JSON.stringify(localHexmap.getHexmapObj()));
    });
}

// ====== Manage menu ====== //
function downloadHexmap() {
    const json = JSON.stringify(localHexmap, null, 2);
    const blob = new Blob([json], {
        type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hexmap.json';
    link.click();
    URL.revokeObjectURL(url);
}

function uploadHexmap(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const json = reader.result;
            const hexmapJson = JSON.parse(json);
            localStorage.setItem('hexmap', json);
            localHexmap = hexmapToHexmap(hexmapJson);
            placeHexmap(localHexmap);
            event.target.value = '';
            console.log('Hexmap uploaded successfully!');
        } catch {
            console.error('Invalid JSON file!');
        }

    }
    reader.readAsText(file);
}

function toggleEditMode(buttonStatus) {
    const editableHeader = document.getElementById('hexmap-header');
    const editableInfos = document.getElementById('hexes-info');
    if (buttonStatus) {
        editableHeader.classList.add('editable');
        localStorage.setItem("editModeActive", "true");
        editModeToggle.checked = true;
        for (const child of editableInfos.children) {
            child.classList.add('editable');
        }
    } else {
        editableHeader.classList.remove('editable');
        localStorage.setItem("editModeActive", "false");
        editModeToggle.checked = false;
        for (const child of editableInfos.children) {
            child.classList.remove('editable');
        }
    }
}

menuButton.addEventListener("click", () => {
    menu.classList.toggle("visible");
    menuButton.classList.toggle("visible");
    menuContents.classList.toggle("visible");
});
newHexmapButton.addEventListener("click", () => {
    event.preventDefault();
    localStorage.removeItem("hexmap");
    window.location.reload();
});
downloadHexmapButton.addEventListener("click", () => {
    event.preventDefault();
    downloadHexmap();
});
uploadHexmapButton.addEventListener("change", (event) => {
    uploadHexmap(event);
    menu.classList.toggle("visible");
    menuButton.classList.toggle("visible");
    menuContents.classList.toggle("visible");
});
editModeToggle.addEventListener("change", (event) => {
    toggleEditMode(event.target.checked);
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

// Edit mode
let editForm;
document.addEventListener("click", (event) => {
    if (event.target.classList.contains("edit-button")) {
        const parentElement = event.target.parentNode;
        editDialog.replaceChildren(editMode(parentElement, localHexmap));
        editDialog.showModal();
        editForm = document.getElementById("edit-form");
        editForm.addEventListener("submit", (event) => {
            event.preventDefault();
            submitEdit(event.target, localHexmap);
            placeHexmap(localHexmap);
            localStorage.setItem("hexmap", JSON.stringify(localHexmap.getHexmapObj()));
            editDialog.close();
        });
    }
});

