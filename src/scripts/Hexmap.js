class Hexmap {
    constructor(
        columns = 0, rows = 0, name = "", description = "",
        scale = "", details = [], hexes = [],
        routes = [], waterways = [], hazards = []
    ) {
        this.columns = columns;
        this.rows = rows;
        this.name = name;
        this.description = description;
        this.scale = scale;
        this.details = details;
        this.hexes = hexes;
        this.routes = routes;
        this.waterways = waterways;
        this.hazards = hazards;
    }

    getColumns() {
        return this.columns;
    }

    getRows() {
        return this.rows;
    }

    setName(name) {
        this.name = name;
    }

    setDescription(description) {
        this.description = description;
    }

    setScale(scale) {
        this.scale = scale;
    }

    setDetails(detailsArr) {
        this.details = detailsArr;
    }

    addDetail(detail) {
        this.details.push(detail);
    }

    getHexmapObj() {
        return {
            name: this.name,
            description: this.description,
            scale: this.scale,
            details: this.details,
            hexes: this.hexes,
            routes: this.routes,
            waterways: this.waterways,
            hazards: this.hazards,
        }
    }

    getHexNorth(currentHex) {
        const hex = getHex(currentHex, 0);
        if (hex) {
            return hex;
        } else {
            return null;
        }
    }

    getHex = (currentHex, direction) => {
        const currentColumn = currentHex.getColumn();
        const currentRow = currentHex.getRow();
        let column;
        let row;
        let hex;
        if (direction === 0) {
            column = currentColumn;
            row = currentRow - 1
        } else if (direction === 1) {
            column = currentColumn + 1;
            row = currentRow + 1;
        }
        return this.hexes.filter(hex => 
            hex.number[0] === column &&
            hex.number[1] === row);
    }
}

class Hex {
    constructor(
        numberArr = [0,0], name = "", description = "",
        terrain = "", contents = [], pois = []
    ) {
        this.number = numberArr;
        this.name = name;
        this.description = description;
        this.terrain = terrain;
        this.contents = contents;
        this.pois = pois;
    }

    getHexColumn() {
        return this.number[0];
    }

    getHexRow() {
        return this.number[1];
    }
    
    setName(name) {
        this.name = name;
    }

    setDescription(description) {
        this.description = description;
    }

    setTerrain(terrain) {
        this.terrain = terrain;
    }

    setContents(contentsArr) {
        this.contents = contentsArr;
    }

    addContent(content) {
        this.contents.push(content);
    }

    setPois(poisArr) {
        this.pois = poisArr;
    }

    addPoi(poi) {
        this.pois.push(poi)
    }
}

export { Hexmap, Hex };
