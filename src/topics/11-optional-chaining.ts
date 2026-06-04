interface Passenger {
    name: string;
    children?: string[]; // El signo de interrogación indica que esta propiedad es opcional
}

const passenger1: Passenger = {
    name: 'Jafeth'
}

const passenger2: Passenger = {
    name: 'Melissa',
    children: ['Natalia', 'Gabriel']
}

const printChildren = ( passenger: Passenger ) => {
    const howManyChildren = passenger.children?.length || 0; // Usamos el operador de encadenamiento opcional para acceder a la propiedad children y obtener su longitud. Si children es undefined, se devuelve 0.
    console.log( passenger.name , howManyChildren );

    return howManyChildren;
}

printChildren( passenger1 );
printChildren( passenger2 );