const file = document.getElementById("file"); // file uploader
const audio = document.getElementById("audio"); // you play audio through this
const canvas = document.getElementById("canvas"); // the tag we draw our visualizer to
const ctx = canvas.getContext("2d"); // allows us to draw to the canvas


const snowman_body = new Image();
snowman_body.src = "images/body.png";

const snowman_head = new Image();
snowman_head.src = "images/head.png";


let audioCtx; // lets us interact with the browser's audio
let analyzer; // the audio analyzer!
let data; // frequency data


// Functions
function draw() { // define a function called 'draw'

    // Resize the canva if the browser is resized (yes I did it during the dev)
    canvas.width = window.screen.width;
    canvas.height = window.screen.height;

    analyzer.getByteFrequencyData(data);

    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear any other rectangles

    const imgWidth = canvas.width / data.length; // define a bar width

    for (let i = 0; i < data.length; i++) { // loop through all frequencies in our data
        const height = data[i];
        const imgHeight = imgWidth * window.screen.width / window.screen.height;

        ctx.drawImage(
            snowman_body,
            i * imgWidth,
            canvas.height - imgHeight,
            imgWidth - 1,
            imgHeight
        ); // create one snowman body

        ctx.drawImage(
            snowman_head,
            i * imgWidth,
            canvas.height - imgHeight - height * window.screen.height / 300,    // 300 rather than 255 so it stops before the top
            imgWidth - 1,
            imgWidth * 16 / 9
        ); // create one snowman body
    }

    requestAnimationFrame(draw);
}



// Run once

// Runs when the user uploads a file
file.onchange = () => { // makes the function run whenever you upload a file
    if (!file.files.length) return; // only run if a file was selected

    audio.src = URL.createObjectURL(file.files[0]); // turn your audio into usable data for your script
};


// Runs  when the user plays the audio file
audio.onplay = () => { // upon playing the song
    if (!audioCtx) { // make sure everything is only initialized once
        audioCtx = new AudioContext(); // if the browser-audio connection doesn't exist, create it!

        const source = audioCtx.createMediaElementSource(audio); // audio source
        analyzer = audioCtx.createAnalyser();

        source.connect(analyzer); // connect analyzer to the audio 
        analyzer.connect(audioCtx.destination); // send to your speakers

        analyzer.fftSize = 32; // scary fast fourier transform, the math that lets this happen

        data = new Uint8Array(analyzer.frequencyBinCount); // array of frequencies!

        draw();
    }

    audioCtx.resume();
};



