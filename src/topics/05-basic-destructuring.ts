
interface AudioPlayer{
    audioVolume: number;
    SonDuration: number;
    song: string;
    details: Details;
}
interface Details{
    author: string;
    year: number;

}

const audioPlayer: AudioPlayer={
    audioVolume: 90,
    SonDuration: 36,
    song: "Mess",
    details: {
        author: "Ed sheeran",
        year: 2015
    }
}

// const song= 'New Song';
// const { song: anotherSong, details} = audioPlayer;
// const {author}=details;
 
// console.log('Song: ',anotherSong);
// console.log('Song: ',song);
// console.log('Author: ', author);


const [ , , trunks='no encontrado']: string[]=['Goku','Vegeta'];

console.error('personaje 3: ', trunks );






export{};