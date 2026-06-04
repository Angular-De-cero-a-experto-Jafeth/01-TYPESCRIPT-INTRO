

function addNumbers(a: number, b:number) {
    return a + b;
}


const addNumbersArrow = (a: number, b: number) => {
    return `${a + b}`;
};

function multiply(firstNumber: number, secondNumber?: number, base: number = 2) {
    return firstNumber * base;
}

/* const result: number = addNumbers(1, 2);
const result2: string = addNumbersArrow(5, 10);
const multiplyResult: number = multiply(5);

console.log({result, result2, multiplyResult}); */

interface Character {
    name:string;
    hp: number;
    showHp:() => void;
}


const healCharacter = ( character: Character, amount: number ) => {
    
    character.hp += amount;
    if (character.hp > 100) {
        character.hp = 100;
    }
}

const strider: Character = {
    name: 'Strider',
    hp: 70,
    showHp() {
        console.log(`Puntos de vida ${this.hp}`);
    }
}

healCharacter(strider, 20);
healCharacter(strider, 20);


strider.showHp();