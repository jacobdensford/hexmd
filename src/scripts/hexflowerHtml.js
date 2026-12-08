import { hexmapMapHtml } from './hexmapHtml.js';
import { Hex } from './Hexmap.js';

export default function hexflowerHtml(hexArr, hexmap) {
    const hexmapNav = document.getElementById("hexmap-nav");
    const currentHex = hexmap.getHex(hexArr);
    const adjacentHexes = hexmap.getAdjacentHexes(currentHex);
    let moves;
    const evenColumn = 
        currentHex.number[0] % 2 === 0 ? true : false;
    if (evenColumn) {
        moves = [
           [0,-1], [1,0], [1,1], [0,1], [-1,1], [-1,0]
        ];
    } else {
        moves = [
            [0,-1], [1,-1], [1,0], [0,1], [-1,0], [-1,-1]
        ];
    }    
    for (let i = 0; i < adjacentHexes.length; i++) {
        if (!adjacentHexes[i]) {
            const newHexNum = [
                currentHex.number[0] + moves[i][0],
                currentHex.number[1] + moves[i][1]
            ];
            const newHex = new Hex(newHexNum, "void", "", "void");
            adjacentHexes[i] = newHex;
        }
    }
    adjacentHexes.push(currentHex);
    adjacentHexes.sort((a, b) => {
        return a.number[1] - b.number[1];
    });
    adjacentHexes.sort((a, b) => {
        return a.number[0] - b.number[0];
    });
    const hexflower = hexmapMapHtml(adjacentHexes, false);
    hexflower.classList.add("hexmap-nav");
    hexflower.removeAttribute('id');
    for (const child of hexflower.children) {
        for (const hex of child.children) {
            const hexNumber = hex.id.split("-")[1];
            hex.removeAttribute('id');
            const hexNumberArr = [];
            hexNumberArr[0] = +hexNumber.split(",")[0];
            hexNumberArr[1] = +hexNumber.split(",")[1];
            if (hexNumberArr[0] === hexArr[0] 
                && hexNumberArr[1] === hexArr[1]) {
                hex.classList.add("current-hex");
            }
            console.log(hex);
        }
    }
    return hexflower;
}
