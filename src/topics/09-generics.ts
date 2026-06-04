

export function whatMyType<T>( argument: T ): T {

    return argument;
}


let amIString = whatMyType<string>('Hello world');
let amINumber = whatMyType<number>(100);
let amIArray = whatMyType<number[]>([1,2,3,4,5]);

console.log(amIString.split(' ')); // Esto funciona porque amIString es de tipo string
console.log(amINumber.toFixed()); // Esto funciona porque amINumber es de tipo number
console.log(amIArray.join('-')); // Esto funciona porque amIArray es de tipo number[]