

export class Person {
    public name: string;
    public lastName: string;
    private address: string;

    constructor( name: string, lastName: string, address: string){
        this.name = name;
        this.lastName = lastName;
        this.address = address;
    }
}

/* export class Hero extends Person {

    public alterEgo: string;
    public age: number;
    public realName: string;

    constructor(alterEgo: string, age: number, realName: string){ 
        super( realName, 'New York' ); // Llamamos al constructor de la clase padre (Person) con el realName como nombre y una dirección vacía
        
        this.alterEgo = alterEgo; 
        this.age = age;
        this.realName = realName;
        
    }
} */

export class Hero {
    public person: Person; // Agregamos una propiedad de tipo Person a la clase Hero

    public alterEgo: string;
    public age: number;
    public realName: string;

    constructor(alterEgo: string, age: number, realName: string, person: Person){ 
        this.alterEgo = alterEgo; 
        this.age = age;
        this.realName = realName;

        this.person = person;
     } 
}

const batman = new Person('Bruce', 'Wayne', 'Gotham City');

const ironman = new Hero('Ironman', 40, 'Tony Stark', batman);

console.log(ironman);
