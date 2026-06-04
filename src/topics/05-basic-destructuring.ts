

interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: "Miraré al Rey",
    details: {
        author: "La Ibi",
        year: 2020
    }
}

const song = 'New song';

const { 
    song: anotherSong, 
    songDuration: duration,
    details
} = audioPlayer;

const { author } = details;

/* const { details: detalles } = audioPlayer;
const { author } = detalles;

const { details: { author: autor } } = audioPlayer;
const { author } = audioPlayer.details; */

/* console.log('Song: ', anotherSong);
console.log('Song: ', duration);
console.log('Song: ', author); */


//Desestructuración de arreglos

const [p1, p2, p3]: string[] = ['Goku', 'Vegeta', 'Trunks'];
//const trunks = dbz[2] || 'No hay personaje';

console.error('Personaje 3: ', p3);
