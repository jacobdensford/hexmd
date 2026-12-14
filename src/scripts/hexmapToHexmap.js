import { Hexmap, Hex } from './Hexmap.js';

export default function hexmapToHexmap(hexmapJson) {
    let name = "";
    let description = "";
    let scale = "";
    let details = "";
    const hexes = [];
    const terrain = [];
    const routes = [];
    const waterways = [];
    const hazards = [];
    let longestColumn = 0;
    let longestRow = 0;
    if (hexmapJson.name) {
        name = hexmapJson.name;
    }
    if (hexmapJson.description) {
        description = hexmapJson.description;
    }
    if (hexmapJson.scale) {
        scale = hexmapJson.scale;
    }
    if (hexmapJson.details) {
        details = hexmapJson.details;
    }
    if (hexmapJson.hexes) {
        for (const hex of hexmapJson.hexes) {
            if (+hex.number[0] > longestColumn) {
                longestColumn = +hex.number[0];
            }
            if (+hex.number[1] > longestRow) {
                longestRow = +hex.number[1];
            }
            const currentHex = [
                [+hex.number[0], +hex.number[1]], 
                hex.name, hex.description, hex.terrain
            ];
            if (hex.details) {
                currentHex.push(hex.details);
            } else {
                currentHex.push("");
            }
            if (hex.contents) {
                currentHex.push(hex.contents);
            } else {
                currentHex.push([]);
            }
            if (hex.pois) {
                currentHex.push(hex.pois);
            } else {
                currentHex.push([]);
            }
            hexes.push(new Hex(...currentHex));
        }
    }
    if (hexmapJson.terrain) {
        for (const each of hexmapJson.terrain) {
            terrain.push(each);
        }
    }
    if (hexmapJson.routes) {
        for (const route of hexmapJson.routes) {
            routes.push(route);
        }
    }
    if (hexmapJson.waterways) {
        for (const waterway of hexmapJson.waterways) {
            waterways.push(waterway);
        }
    }
    if (hexmapJson.hazards) {
        for (const hazard of hexmapJson.hazards) {
            hazards.push(hazard);
        }
    }
    const newHexmap = [
        name, description, scale, details,
        hexes, terrain, routes, waterways, 
        hazards,
    ];
    return new Hexmap(longestColumn, longestRow, ...newHexmap);
}
