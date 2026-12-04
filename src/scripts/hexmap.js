export default function hexmapHtml(hexmapObj) {
    const { name, description, hexes, routes, waterways, hazards } = hexmapObj;
    const hexmapMap = document.getElementById("hexmap-map");
    const newHexmapMap = hexmapMapHtml(hexes);
    hexmapMap.parentNode.replaceChild(newHexmapMap, hexmapMap);
    const longest = hexmapSize(hexes);
    const r = document.querySelector(':root');
    r.style.setProperty('--hex-size', `${124 / longest[0]}vw`);
    const hexmapTitle = document.getElementById("hexmap-title");
    hexmapTitle.innerText = name;
    const hexmapDescription = document.getElementById("hexmap-description");
    hexmapDescription.innerText = description;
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
    hex.id = `hex-${hexObj.number}`;
    hex.classList.add("hex", hexObj.terrain ? hexObj.terrain : "void");
    const hexLabel = document.createElement("div");
    hexLabel.classList.add("hex-label");
    if (hexObj.name && hexObj.name !== "void") {
            hexLabel.innerText = hexObj.name;
            hexLabel.classList.add("hex-name");
            hex.href = "";
    } else if (hexObj.number && hexObj.name !== "void") {
        hexLabel.innerText = hexObj.number;
        hex.href = "";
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

