import { rollDice } from './dice.js';
import { Hexmap, Hex } from './Hexmap.js';

import terrainTypes from '../data/terrain.json' with {type: 'json'};

function hexmapGenerator(terrainArr, sizeArr = [6,4], scale = "6 miles", name = "Untitled Hexmap", description = "A randomly generated Hexmap") {
    const hexmap = new Hexmap(sizeArr[0], sizeArr[1], name, description, scale);
    const terrainForHexmap = [...terrainArr];
    for (const terrainSet of Object.values(terrainTypes)) {
        for (const terrain of terrainSet) {
            if (!terrainForHexmap.includes(terrain)) {
                terrainForHexmap.push(terrain);
            }
        }
    }
    hexmap.setTerrain(terrainForHexmap);
    const columns = hexmap.getColumns();
    const rows = hexmap.getRows();
    for (let i = 1; i <= columns; i++) {
        for (let n = 1; n <= rows; n++) {
            const newHex = new Hex([i,n]);
            const terrainNum = rollDice(terrainArr.length) - 1;
            const hexTerrain = terrainArr[terrainNum];
            newHex.setTerrain(hexTerrain);
            hexmap.hexes.push(newHex);
        }
    }
    return hexmap;
}

export { hexmapGenerator };
