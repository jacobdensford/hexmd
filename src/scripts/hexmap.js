function hexmapHtml(hexmapObj) {
    const { name, description, scale, hexes, routes, waterways, hazards } = hexmapObj;
    const hexmapMap = document.getElementById("hexmap-map");
    const newHexmapMap = hexmapMapHtml(hexes);
    hexmapMap.parentNode.replaceChild(newHexmapMap, hexmapMap);
    const longest = hexmapSize(hexes);
    const r = document.querySelector(':root');
    r.style.setProperty('--hex-size', `min(${124 / longest[0]}vw, 160px`);
    document.title = name;
    const hexmapTitle = document.getElementById("hexmap-title");
    hexmapTitle.innerText = name;
    const hexmapDescription = document.getElementById("hexmap-description");
    hexmapDescription.innerText = description;
    const hexmapScale = document.getElementById("hexmap-scale-detail");
    hexmapScale.innerText = scale;
    const hexesInfo = document.getElementById("hexes-info");
    const newHexesInfo = hexesInfoHtml(hexes);
    hexesInfo.parentNode.replaceChild(newHexesInfo, hexesInfo);
    return;
}

function hexmapMapHtml(hexesArr) {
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
    const balancedColumns = balanceHexColumns(allColumns);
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

function hexHtml(hexObj) {
    const hex = document.createElement("a");
    hex.id = `hex-${hexObj.number[0]}${hexObj.number[1]}`;
    hex.classList.add("hex", hexObj.terrain ? hexObj.terrain : "void");
    const hexLabel = document.createElement("div");
    hexLabel.classList.add("hex-label");
    if (hexObj.name && hexObj.name !== "void") {
            hexLabel.innerText = hexObj.name;
            hexLabel.classList.add("hex-name");
            hex.href = `#hex-info-${hexObj.number[0]}${hexObj.number[1]}`;
    } else if (hexObj.number && hexObj.name !== "void") {
        hexLabel.innerText = hexObj.number;
        hex.href = `#hex-info-${hexObj.number[0]}${hexObj.number[1]}`;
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

function hexesInfoHtml(hexesArr) {
    const hexesInfo = document.createElement("section");
    hexesInfo.id = "hexes-info";
    for (const hex of hexesArr) {
        const hexInfo = hexInfoHtml(hex);
        if (hexInfo) {
            hexesInfo.appendChild(hexInfo);
        }
    }
    return hexesInfo;
}   

function hexInfoHtml(hex) {
    if (
        (!hex.description || hex.description.length === 0) && 
        (!hex.contents || hex.contents.length === 0) && 
        (!hex.pois || hex.pois.length === 0)
        ) {
        return null;
    }
    const hexInfo = document.createElement("section");
    const headerText = document.createElement("h2");
    const description = document.createElement("p");
    const header = document.createElement("header");
    const contents = document.createElement("ul");
    hexInfo.classList.add("hex-info");
    hexInfo.id = `hex-info-${hex.number[0]}${hex.number[1]}`
    headerText.classList.add("hex-title");
    description.classList.add("hex-description");
    header.classList.add("hex-header");
    contents.classList.add("hex-contents");
    headerText.innerText = hex.name ? hex.name : hex.number;
    description.innerText = hex.description;
    header.appendChild(headerText);
    header.appendChild(description);
    hexInfo.appendChild(header);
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
    hexInfo.appendChild(contents);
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

export { hexmapHtml };
