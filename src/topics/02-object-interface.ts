
const skills: string[] = ['Bash','Counter','Healing','Damage'];

interface Character {
    name: string;
    hp: number;
    skills: string[];
    homeTown?: string;
}

const strider: Character = {
    name: 'Strider',
    hp: 100,
    skills: ['Bash', 'Counter']
};


strider.homeTown = 'Rivendell';


console.table(strider);