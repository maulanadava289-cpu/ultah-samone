const button = document.getElementById("starBtn");

button.addEventListener("click", function () {

    const judul = "🎉 Happy 19th Birthday, Agit! 🎂";

const pesan = "Selamat ulang tahun yang ke-19 ya! 🥳 Semoga di usia yang baru ini kamu selalu diberikan kesehatan, kebahagiaan, panjang umur, dan semua urusanmu dimudahkan. Semoga setiap impian yang sedang kamu perjuangkan bisa tercapai satu per satu. Tetap jadi pribadi yang baik, kuat, dan selalu punya alasan untuk tersenyum setiap hari. 🤍";

const penutup = "Wishing you a year full of happiness, good health, and beautiful moments. ✨";

    confetti({
    particleCount: 180,
    spread: 120,
    origin: { y: 0.6 }
});

const music = 
document.getElementById("bgMusic");
music.play();

document.querySelector(".rose-left").classList.add("show");
document.querySelector(".rose-right").classList.add("show");

document.querySelector(".container").innerHTML = `
    <div class="message opening">
        <h1>✨ Every birthday is a new beginning ✨</h1>

        <p>
            ...and this little gift is made especially for you.
        </p>
    </div>
`;

setTimeout(() => {

    document.querySelector(".container").innerHTML = `
    <div class="message">
        <div class="heart"></div>

        <img id="fotoAgit" class="foto"
        src="images/foto.jpg.jpeg">

        <h1 id="judul"></h1>
        <p id="pesan"></p>
        <h2 id="penutup"></h2>

        <button id="nextBtn" class="next-btn"
        style="display:none;">
        next page →
        </button>
    </div>
`;

let i = 0;
const tulisJudul = setInterval(() => {
    document.getElementById("judul").textContent += judul[i];
    i++;

    if (i >= judul.length) {
        clearInterval(tulisJudul);

        let j = 0;
        const tulisPesan = setInterval(() => {
            document.getElementById("pesan").textContent += pesan[j];
            j++;

            if (j >= pesan.length) {
                clearInterval(tulisPesan);
                document.getElementById("penutup").textContent = penutup;
                
                const nextBtn =
                document.getElementById("nextBtn");
                nextBtn.style.display =
                "inline-block";
                nextBtn.onclick = halaman2;

                document.getElementById("fotoAgit").classList.add("show");

                const foto = document.getElementById("fotoAgit");

const daftarFoto = [
    "images/foto.jpg.jpeg",
    "images/foto.jpg (2).jpeg", 
];

let indexFoto = 0;

setInterval(() => {
    indexFoto = (indexFoto + 1) % daftarFoto.length;
    foto.src = daftarFoto[indexFoto];
}, 3000);
            }
        }, 30);
    }
}, 100);

});


const hearts = document.querySelector(".floating-hearts");

setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}, 500);


const stars = document.querySelector(".stars");

for(let i = 0; i < 100; i++){
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDuration = (1 + Math.random() * 3) + "s";
    stars.appendChild(star);
}

});

function halaman2(){

document.querySelector(".container").innerHTML = `

<div class="message">

<img class="foto show"
src="images/foto.jpg (2).jpeg">

<h1>💖 A Little Message For You 💖</h1>

<p>

Terima kasih ya karena selama ini sudah selalu ada, sudah mau mengerti aku dalam berbagai keadaan, baik saat semuanya terasa mudah maupun saat keadaan lagi tidak baik-baik saja.

Aku bersyukur bisa mengenal kamu sampai sejauh ini.

Semoga ke depannya kita sama-sama terus berkembang menjadi pribadi yang lebih baik, saling mendukung, saling menyemangati, dan semoga kalau suatu saat ada salah paham atau ngambek, semuanya tidak berlangsung lama dan selalu bisa diselesaikan dengan baik.

Tetap jaga kesehatan, jangan terlalu capek, dan semoga hari-harimu selalu dipenuhi hal-hal baik.

</p>

<h2>
See you in every beautiful chapter ahead. 🤍
</h2>

<button
id="next2"
class="next-btn">

Last Page →

</button>

</div>

`;

document.getElementById("next2").onclick = halaman3;

}

function halaman3(){

    document.body.style.background =
"linear-gradient(180deg,#050816,#111c42,#1b2d6b)";

document.querySelector(".container").innerHTML = `
<div class="message">

<h1>💖 Thank You 💖</h1>

<p>

Terima kasih ya selama ini udah selalu ada.

Makasih karena udah mau ngerti semua kondisi aku,
baik saat semuanya berjalan lancar maupun saat lagi nggak mudah.

Semoga kita bisa terus saling support, saling menguatkan,
dan kalau suatu saat ada ngambek-ngambekan,
semoga nggak lama-lama. 😊

Tetap semangat buat semua yang sedang kamu perjuangkan.
Aku percaya kamu bisa melewati semuanya.

</p>

<h2>
Take care, keep smiling,
and enjoy every little moment.
Happy Birthday once again! 🤍
</h2>

</div>
`;

setTimeout(() => {

    confetti({
        particleCount: 300,
        spread: 180,
        origin: { y: 0.6 }
    });

    const interval = setInterval(()=>{

    confetti({
        particleCount:20,
        spread:120,
        origin:{
            x:Math.random(),
            y:Math.random()-0.2
        }
    });

},200);

setTimeout(()=>{
    clearInterval(interval);
},4000);

    document.querySelector(".container").innerHTML = `
        <div class="message finale">
            <h1>🎉 Happy Birthday Tiara 🎂</h1>

            <p>
                May happiness always find you.<br>
                Keep smiling, keep shining,<br>
                and never stop chasing your dreams. ✨
            </p>

            <h2>🤍 Thank You For Everything 🤍</h2>
        </div>
    `;

}, 4000);

}






