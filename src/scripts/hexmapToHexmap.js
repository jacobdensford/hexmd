import { Hexmap, Hex } from './Hexmap.js';

export default function hexmapToHexmap(hexmapJson) {
    const hexes = [];
    let longestColumn = 0;
    let longestRow = 0;
    for (const hex of hexmapJson.hexes) {
        if (hex.number[0] > longestColumn) {
            longestColumn = hex.number[0];
        }
        if (hex.number[1] > longestRow) {
            longestRow = hex.number[1];
        }
        const currentHex = [
            hex.number, hex.name, hex.description, hex.terrain
        ];
        if (hex.contents) {
            // later, this will make objects with Content classes
            currentHex.push(hex.contents);
        } else {
            currentHex.push([]);
        }
        if (hex.pois) {
            // ditto
            currentHex.push(hex.pois);
        } else {
            currentHex.push([]);
        }
        hexes.push(new Hex(...currentHex));
    }
    // ditto for routes
    // and for waterways
    // and for hazards
    // and for details
    const newHexmap = [
        hexmapJson.name, hexmapJson.description,
        hexmapJson.scale, hexmapJson.details,
        hexes, hexmapJson.routes,
        hexmapJson.waterways, hexmapJson.hazards,
    ];
    return new Hexmap(longestColumn, longestRow, ...newHexmap);
}
