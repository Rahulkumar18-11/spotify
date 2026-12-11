console.log("Welcome to Spotify");

let songIndex = 0;
let songs = [
	{ songName: "Salam-e-Ishq", filePath: "1.mp3", coverPath: "1.jpg" },
	{ songName: "Ishq", filePath: "2.mp3", coverPath: "2.jpg" },
	{ songName: "celeo", filePath: "3.mp3", coverPath: "3.jpg" },
	{ songName: "rabaa", filePath: "4.mp3", coverPath: "4.jpg" },
	{ songName: "kariya", filePath: "Sadiya Kariya Ankush Raja 128 Kbps.mp3", coverPath: "5.jpg" },
	{ songName: "smack", filePath: "6.mp3", coverPath: "1.jpg" },
	{ songName: "legal", filePath: "7.mp3", coverPath: "7.jpg" },
	{ songName: "Sakhiyan", filePath: "8.mp3", coverPath: "8.jpg" },
	{ songName: "heaven", filePath: "9.mp3", coverPath: "9.jpg" },
	{ songName: "chunariya", filePath: "chunriya.mp3", coverPath: "9.jpg" },
	{ songName: "2 khatole", filePath: "2 Khatole Mj Sindhu 320 Kbps.mp3", coverPath: "9.jpg" },
	{ songName: "love", filePath: "9.mp3", coverPath: "9.jpg" },
];

let audioElement = new Audio(songs[songIndex].filePath);
let masterPlay = document.getElementById('masterPlay');
let myprogressbar = document.getElementById('myprogressbar');
let gif = document.getElementById('gif');
let mastersongname = document.getElementById('mastersongname');
let songItems = Array.from(document.getElementsByClassName('songItem'));

songItems.forEach((element, i) => {
	element.getElementsByTagName("img")[0].src = songs[i].coverPath;
	element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

masterPlay.addEventListener('click', () => {
	if (audioElement.paused || audioElement.currentTime <= 0) {
		audioElement.play();
		masterPlay.classList.remove('fa-play-circle');
		masterPlay.classList.add('fa-pause-circle');
		gif.style.opacity = 1;
	} else {
		audioElement.pause();
		masterPlay.classList.remove('fa-pause-circle');
		masterPlay.classList.add('fa-play-circle');
		gif.style.opacity = 0;
	}
});

audioElement.addEventListener('timeupdate', () => {
	let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
	myprogressbar.value = progress;
});

myprogressbar.addEventListener('change', () => {
	audioElement.currentTime = (myprogressbar.value * audioElement.duration) / 100;
});

const makeAllPlays = () => {
	Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
		element.classList.remove('fa-pause-circle');
		element.classList.add('fa-play-circle');
	});
};

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
	element.addEventListener('click', (e) => {
		makeAllPlays();
		songIndex = parseInt(e.target.id);
		e.target.classList.remove('fa-play-circle');
		e.target.classList.add('fa-pause-circle');
		audioElement.src = songs[songIndex].filePath;
		mastersongname.innerText = songs[songIndex].songName;
		audioElement.currentTime = 0;
		audioElement.play();
		gif.style.opacity = 1;
		masterPlay.classList.remove('fa-play-circle');
		masterPlay.classList.add('fa-pause-circle');
	});
});

document.getElementById('next').addEventListener('click', () => {
	if (songIndex >= songs.length - 1) {
		songIndex = 0;
	} else {
		songIndex += 1;
	}
	audioElement.src = songs[songIndex].filePath;
	mastersongname.innerText = songs[songIndex].songName;
	audioElement.currentTime = 0;
	audioElement.play();
	gif.style.opacity = 1;
	masterPlay.classList.remove('fa-play-circle');
	masterPlay.classList.add('fa-pause-circle');
});

document.getElementById('previous').addEventListener('click', () => {
	if (songIndex <= 0) {
		songIndex = 0;
	} else {
		songIndex -= 1;
	}
	audioElement.src = songs[songIndex].filePath;
	mastersongname.innerText = songs[songIndex].songName;
	audioElement.currentTime = 0;
	audioElement.play();
	gif.style.opacity = 1;
	masterPlay.classList.remove('fa-play-circle');
	masterPlay.classList.add('fa-pause-circle');
});


