const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const title = document.getElementById('title');

let isPlaying = false;

// Hàm phát nhạc
function playSong() {
    isPlaying = true;
    playBtn.innerText = 'Pause';
    playBtn.style.backgroundColor = '#2ecc71'; // Đổi sang màu xanh khi phát
    audio.play();
}

// Hàm dừng nhạc
function pauseSong() {
    isPlaying = false;
    playBtn.innerText = 'Play';
    playBtn.style.backgroundColor = '#e74c3c'; // Đổi về màu đỏ khi dừng
    audio.pause();
}

// Sự kiện khi click vào nút
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});
