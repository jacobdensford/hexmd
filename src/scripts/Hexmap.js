class Hexmap {
    constructor(
        columns = 0, rows = 0, name = "", description = "",
        scale = "", details = "", hexes = [], 
        terrain = [], routes = [], waterways = [], hazards = []
    ) {
        this.columns = +columns;
        this.rows = +rows;
        this.name = name;
        this.description = description;
        this.scale = scale;
        this.details = details;
        this.hexes = hexes.sort((a, b) => a[1] - b[1]).sort((a, b) => a[0] - b[0]);
        this.terrain = terrain;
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

    getName() {
        return this.name;
    }

    getDescription() {
        return this.description;
    }

    getScale() {
        return this.scale;
    }

    getDetails() {
        return this.details;
    }

    getHexes() {
        return this.hexes;
    }

    getTerrain() {
        return this.terrain;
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

    setColumns(columns) {
        if (columns < this.columns) {
            this.hexes = this.hexes.filter((hex) => {
                return hex.getHexColumn() <= columns;
            }); 
        } else if (columns > this.columns) {
            for (let i = +this.columns + 1; i <= columns; i++) {
                for (let n = 1; n <= this.rows; n++) {
                    this.hexes.push(new Hex([i,n]));
                }
            }
        }
        this.columns = columns;
    }

    setRows(rows) {
        if (rows < this.rows) {
            this.hexes = this.hexes.filter((hex) => {
                return hex.getHexRow() <= rows;
            }); 
        } else if (rows > this.rows) {
            for (let i = 1; i <= +this.columns; i++) {
                for (let n = this.rows + 1; n <= rows; n++) {
                   this.hexes.push(new Hex([i,n]));
                }
            }
        }
        this.rows = rows;
    }

    setDetails(details) {
        this.details = details;
    }

    setTerrain(terrainArr) {
        this.terrain = terrainArr;
    }

    getHexmapObj() {
        return {
            name: this.name,
            description: this.description,
            scale: this.scale,
            details: this.details,
            hexes: this.hexes.map((hex) => hex.getHexObj()),
            terrain: this.terrain,
            routes: this.routes,
            waterways: this.waterways,
            hazards: this.hazards,
        }
    }

    getHex(hexNumberArr) {
        const column = hexNumberArr[0];
        const row = hexNumberArr[1];
        return this.hexes.filter(
            hex => hex.number[0] === column 
            && hex.number[1] === row
        )[0];
    }

    getHexNorth(currentHex) {
        const hex = getHex(currentHex, 0);
        if (hex) {
            return hex;
        } else {
            return null;
        }
    }

    getHexNorthEast(currentHex) {
        const hex = getHex(currentHex, 1);
        if (hex) {
            return hex;
        } else {
            return null;
        }
    }

    getHexSouthEast(currentHex) {
        const hex = getHex(currentHex, 2);
        if (hex) {
            return hex;
        } else {
            return null;
        }
    }

    getHexSouth(currentHex) {
        const hex = getHex(currentHex, 3);
        if (hex) {
            return hex;
        } else {
            return null;
        }
    }

    getHexSouthWest(currentHex) {
        const hex = getHex(currentHex, 4);
        if (hex) {
            return hex;
        } else {
            return null;
        }
    }

    getHexNorthWest(currentHex) {
        const hex = getHex(currentHex, 5);
        if (hex) {
            return hex;
        } else {
            return null;
        }
    }

    getAdjacentHexes(currentHex) {
        const hexes = [];
        const currentColumn = currentHex.getHexColumn();
        const currentRow = currentHex.getHexRow();
        const evenColumn = 
            currentColumn % 2 === 0 ? true : false;
        let moves = []
        if (evenColumn) {
            moves = [
                [0,-1], [1,0], [1,1], [0,1], [-1,1], [-1,0]
            ];
        } else {
            moves = [
                [0,-1], [1,-1], [1,0], [0,1], [-1,0], [-1,-1]
            ];
        }
        for (const move of moves) {
            hexes.push(
                this.hexes.filter( hex => 
                    hex.number[0] === currentColumn + move[0] 
                    && hex.number[1] === currentRow + move[1]
                )[0]
            );
        }
        return hexes;
    }

    sortHexes() {
        this.hexes.sort((a, b) => {
            return a.getHexColumn() - b.getHexColumn() ||
            a.getHexRow() - b.getHexRow();
        });
    }
}

class Hex {
    constructor(
        numberArr = [0,0], name = "", description = "",
        terrain = "blank", details = "", contents = [], pois = []
    ) {
        this.number = numberArr;
        this.name = name;
        this.description = description;
        this.terrain = terrain;
        this.details = details;
        this.contents = contents;
        this.pois = pois;
    }

    getHexColumn() {
        return +this.number[0];
    }

    getHexRow() {
        return +this.number[1];
    }

    getHexName() {
        return this.name;
    }

    getHexDesc() {
        return this.description;
    }

    getHexTerrain() {
        return this.terrain;
    }

    getHexDetails() {
        return this.details;
    }

    getHexObj() {
        return {
            number: this.number,
            name: this.name,
            description: this.description,
            terrain: this.terrain,
            details: this.details,
            contents: this.contents,
            pois: this.pios,
        };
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

    setDetails(details) {
        this.details = details;
    }

    setContents(contentsArr) {
        this.contents = contentsArr;
    }

    setPois(poisArr) {
        this.pois = poisArr;
    }

    addContent(content) {
        this.contents.push(content);
    }

    addPoi(poi) {
        this.pois.push(poi)
    }
}

export { Hexmap, Hex };
