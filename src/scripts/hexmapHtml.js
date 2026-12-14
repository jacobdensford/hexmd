import { marked } from 'marked';
import hexflowerHtml from './hexflowerHtml.js';

function hexmapHtml(hexmapObj) {
    const { name, description, scale, details, hexes, routes, waterways, hazards } = hexmapObj;
    const hexmapHeader = document.createElement("div");
    hexmapHeader.id = "hexmap-header";
    const editButton = document.createElement('button');
    editButton.classList.add("edit-button");
    editButton.innerText = "Edit";
    hexes.sort((a, b) => a[1] - b[1]).sort((a, b) => a[0] - b[0]);

    const hexmapMap = hexmapMapHtml(hexes);
    const longest = hexmapSize(hexes);
    const cssProperty = ['--hex-size', `min(${100 / longest[0]}vw, 160px)`];
    const hexmapTitle = document.createElement("h1");
    hexmapTitle.id = "hexmap-title";
    hexmapTitle.innerText = name;
    const hexmapDescription = document.createElement("p");
    hexmapDescription.id = "hexmap-description";
    hexmapDescription.innerText = description;
    const hexmapScale = document.createElement("p");
    hexmapScale.id = "hexmap-scale";
    hexmapScale.innerText = `1 hex = ${scale}`;
    const hexesInfo = hexesInfoHtml(hexes, hexmapObj);
    hexmapHeader.appendChild(hexmapTitle);
    hexmapHeader.appendChild(hexmapDescription);
    hexmapHeader.appendChild(hexmapMap);
    hexmapHeader.appendChild(hexmapScale);
    hexmapHeader.appendChild(editButton);
    return [hexmapHeader, hexesInfo, name, cssProperty];
}

function hexmapMapHtml(hexesArr, balance = true) {
    const hexmap = document.createElement("nav");
    hexmap.id = "hexmap-map";
    let currentColumn = hexesArr[0].number[0];
    let currentColumnHexes = [];
    let allColumns = [];
    for (const hex of hexesArr) {
        if (currentColumn !== hex.number[0]) {
            allColumns.push(currentColumnHexes);
            currentColumn = hex.number[0];
            currentColumnHexes = [hex];
        } else {
            currentColumnHexes.push(hex);
        }
    }
    allColumns.push(currentColumnHexes);
    let balancedColumns;
    if (balance) {
        balancedColumns = balanceHexColumns(allColumns);
    } else {
        balancedColumns = allColumns;
    }
    for (const column of balancedColumns) {
        hexmap.append(hexColumnHtml(column));
    }
    return hexmap;
}

function hexmapSize(hexesArr) {
    let longestColumn = 0;
    let longestRow = 0;
    for (const hex of hexesArr) {
        if (hex.number) {
            if (hex.number[0] > longestColumn) {
                longestColumn = hex.number[0];
            }
            if (hex.number[1] > longestRow) {
                longestRow = hex.number[1];
            }
        }
    }
    return [longestColumn, longestRow];
}

function hexColumnHtml(hexesArr) {
    const column = document.createElement("div");
    column.classList.add("hexmap-column");
    for (const hex of hexesArr) {
        column.appendChild(hexHtml(hex));
    }
    return column;
}

function balanceHexColumns(hexColumnsArrs) {
    const longestColumn = hexColumnsArrs.reduce(
        (largest, current) =>
            current[current.length - 1].number[1] > largest[largest.length - 1].number[1] ? current : largest
    );
    const longestColumnLength = longestColumn[longestColumn.length - 1].number[1];
    for (const column of hexColumnsArrs) {
        for (let i = 1; i <= longestColumnLength; i++) {
            if (column[i - 1] && i < column[i - 1].number[1]) {
                const newHex = {
                    number: [column[i-1].number[0],i],
                    name: "void",
                    terrain: "void",
                };
                column.splice(i-1, 0 , newHex)
            } else if (!column[i-1]) {
                const newHex = {
                    number: [column[0].number[0],i],
                    name: "void",
                    terrain: "void",
                }
                column.splice(i-1, 0 , newHex)
            }
        }
    }
    return hexColumnsArrs;
}

function hexHtml(hexObj, flower = false) {
    const hex = document.createElement("a");
    hex.id = `hex-${hexObj.number[0]}-${hexObj.number[1]}`;
    hex.classList.add("hex", hexObj.terrain ? hexObj.terrain : "void");
    const hexLabel = document.createElement("div");
    hexLabel.classList.add("hex-label");
    //if (hexObj.name && hexObj.name !== "void") {
    //        hexLabel.innerText = hexObj.name;
    //        hexLabel.classList.add("hex-name");
    //        hex.href = `#hex-info-${hexObj.number[0]}-${hexObj.number[1]}`;
    //} else if (hexObj.number && hexObj.name !== "void") {
    //    hexLabel.innerText = hexObj.number;
    //    hex.href = `#hex-info-${hexObj.number[0]}-${hexObj.number[1]}`;
    //}
    if (hexObj.getHexTerrain() !== "void") {
        hexLabel.innerText = hexObj.number;
        hex.href = `#hex-info-${hexObj.number[0]}-${hexObj.number[1]}`;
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

function hexesInfoHtml(hexesArr, hexmapObj) {
    const hexesInfo = document.createElement("section");
    hexesInfo.id = "hexes-info";
    hexesInfo.appendChild(hexmapInfoHtml(hexmapObj));
    for (const hex of hexesArr) {
        const hexInfo = hexInfoHtml(hex, hexmapObj);
        if (hexInfo) {
            hexesInfo.appendChild(hexInfo);
        }
    }
    return hexesInfo;
}

function hexmapInfoHtml(hexmapObj) {
    const hexmapDetails = document.createElement("section");
    const editButton = document.createElement('button');
    editButton.classList.add("edit-button");
    editButton.innerText = "Edit";
    hexmapDetails.id = "hexmap-info";
    hexmapDetails.innerHTML = marked.parse(hexmapObj.details);
    hexmapDetails.append(editButton);
    return hexmapDetails;
}

function hexInfoHtml(hex, hexmapObj) {
    if (hex.name === " " || (!hex.terrain || hex.terrain.length === 0 || hex.terrain === " " || hex.terrain === "void")) {
        return null;
    }
    const hexInfo = document.createElement("section");
    const headerText = document.createElement("h2");
    const headerLink = document.createElement("a");
    const terrain = document.createElement("p");
    const description = document.createElement("blockquote");
    const header = document.createElement("header");
    const contents = document.createElement("ul");
    const infoDiv = document.createElement("div");
    const headerDiv = document.createElement("div");
    const editButton = document.createElement('button');
    const hexDetails = document.createElement('div');
    hexDetails.classList.add('hex-details');
    editButton.classList.add("edit-button");
    editButton.innerText = "Edit";
    const hexflower = hexflowerHtml(hex.number, hexmapObj);
    infoDiv.classList.add("info-div");
    hexInfo.classList.add("hex-info");
    hexInfo.id = `hex-info-${hex.number[0]}-${hex.number[1]}`
    headerLink.href = "#top";
    headerText.classList.add("hex-title");
    terrain.classList.add("hex-terrain");
    description.classList.add("hex-description");
    header.classList.add("hex-header");
    contents.classList.add("hex-contents");
    headerText.innerText = hex.name ? hex.name : hex.number;
    terrain.innerText = hex.terrain;
    description.innerHTML = marked.parse(hex.description);
    headerLink.appendChild(headerText);
    headerDiv.appendChild(headerLink);
    headerDiv.appendChild(terrain);
    header.appendChild(headerDiv);
    header.appendChild(hexflower);
    hexInfo.appendChild(header);
    if (hex.description && hex.description !== "") {
        infoDiv.appendChild(description);
    }
    if (hex.details && hex.details !== "") {
        hexDetails.innerHTML = marked.parse(hex.getHexDetails());
        infoDiv.appendChild(hexDetails);
    }
    if (hex.contents) {
        for (const content of hex.contents) {
            contents.appendChild(contentHtml(content));
        }
    }
    if (hex.pois) {
        for (const poi of hex.pois) {
            contents.appendChild(contentHtml(poi));
        }
    }
    infoDiv.appendChild(contents);
    hexInfo.appendChild(infoDiv);
    hexInfo.appendChild(editButton);
    return hexInfo;
}

function contentHtml(content) {
    const contentLi = document.createElement('li');
    const contentName = document.createElement('strong');
    const contentDescription = document.createElement('span');
    contentLi.classList.add("hex-content");
    contentLi.classList.add(content.visibility);
    if (content.type) {
        contentLi.classList.add(content.type);
    }
    contentName.innerText = `${content.name}. `;
    contentDescription.innerText = content.description;
    contentLi.appendChild(contentName);
    contentLi.appendChild(contentDescription);
    return contentLi;
}

export { hexmapHtml, hexmapMapHtml };
