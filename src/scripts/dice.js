class Dice {
    constructor(sides) {
        this.sides = sides
    }

    roll(times = 1) {
        const results = [];
        for (let i = 0; i < times; i++) {
            results.push(Math.floor(Math.random() * this.sides) + 1);
        }
        return results;
    }
}

function rollDice(sides = 20, times = 1) {
    const results = [];
    for (let i = 0; i < times; i++) {
        results.push(Math.floor(Math.random() * sides) + 1);
    }
    return results;
}

export { Dice, rollDice };
