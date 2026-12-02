import hexmapJson from '../data/hexmap.json' with {type: 'json'};

function hexmapHtml(hexmapObj) {
    const { name, hexes, routes, waterways, hazards } = hexmapObj;
    const hexmap = document.createElement("nav");
    hexmap.id = "hexmap";
    let currentColumn = hexColumn(hexes[0]);
    let currentColumnHexes = [];
    for (const hex of hexes) {
        if (currentColumn !== hexColumn(hex)) {
            const column = hexColumnHtml(currentColumnHexes);
            hexmap.append(column);
            currentColumn = hexColumn(hex);
            currentColumnHexes = [hex];
        } else {
            currentColumnHexes.push(hex);
        }
    }
    const column = hexColumnHtml(currentColumnHexes);
    hexmap.append(column);
    return hexmap;
}

function hexColumnHtml(hexesArr) {
    const column = document.createElement("div");
    column.classList.add("hexmap-column");
    for (const hex of hexesArr) {
        column.appendChild(hexHtml(hex));
    }
    return column;
}

function hexHtml(hexObj) {
    const hex = document.createElement("a");
    hex.id = `hex-${hexObj.number}`;
    hex.classList.add("hex", hexObj.terrain);
    const hexLabel = document.createElement("div");
    hexLabel.classList.add("hex-label");
    if (hexObj.name) {
        hexLabel.innerText = hexObj.name;
        hexLabel.classList.add("hex-name");
    } else {
        hexLabel.innerText = hexObj.number;
    }
    hex.appendChild(hexLabel);
    if (hexObj.pois) {
        const pois = poisHtml(hexObj.pois);
        hex.appendChild(pois);
    }
    return hex;
}

function poisHtml(poiArr) {
    const pois = document.createElement("div");
    pois.classList.add("pois");
    for (const poi of poiArr) {
        pois.appendChild(poiHtml(poi));
    }
    return pois;
}

function poiHtml(poiObj) {
    const poi = document.createElement("div");
    poi.classList.add("poi", poiObj.type);
    return poi;
}

function hexColumn(hexObj) {
    return +hexObj.number.slice(0, 2);
}

function hexRow(hexObj) {
    return +hexObj.number.slice(2, 4);
}

/*
function Hex(number, terrain = "void", poi = null) {
    this.number = number;
    this.terrain = terrain;
    this.poi = poi;

    this.column = +number.slice(0, 2);
    this.row = +number.slice(2, 4);

    this.a = document.createElement("a");
    this.a.classList.add("hex");
    this.a.classList.add(terrain);

    if (poi) {
        this.a.classList.add(poi);
    }

    const numberDiv = document.createElement("div");
    numberDiv.classList.add("hex-number");
    numberDiv.innerText = number;

    this.a.appendChild(numberDiv);
}

const hex0101 = new Hex("0101", "plains", "settlement");
const hex0102 = new Hex("0102", "water");
const hex0103 = new Hex("0103", "water");
const hex0201 = new Hex("0201", "plains");
const hex0202 = new Hex("0202", "water");
const hex0203 = new Hex("0203", "water");
const hex0301 = new Hex("0301", "mountains");
const hex0302 = new Hex("0302", "plains", "settlement");
const hex0303 = new Hex("0303", "water");
const hex0401 = new Hex("0401", "mountains", "dungeon");
const hex0402 = new Hex("0402", "forest");
const hex0403 = new Hex("0403", "forest", "dungeon");
const hex0501 = new Hex("0501", "mountains");
const hex0502 = new Hex("0502", "forest");
const hex0503 = new Hex("0503", "forest", "dungeon");
const data = [
    [hex0101, hex0102, hex0103,],
    [hex0201, hex0202, hex0203,],
    [hex0301, hex0302, hex0303,],
    [hex0401, hex0402, hex0403,],
    [hex0501, hex0502, hex0503,],
];

*/

document.addEventListener("DOMContentLoaded", () => {
    const hexmap = document.getElementById("hexmap");
    const newHexmap = hexmapHtml(hexmapJson);
    hexmap.parentNode.replaceChild(newHexmap, hexmap);

/*    for (const column of data) {
        const newColumn = document.createElement("div");
        newColumn.classList.add("hexmap-column");
        for (const hex of column) {
            newColumn.appendChild(hex.a);
        }
        hexmap.appendChild(newColumn);
    }*/
});

