const pass = "Bahbek";

function unlock(){

    let value = document
        .getElementById('password')
        .value;

    if(value === pass){

        document.getElementById("login")
            .style.display = "none";

        document.getElementById("main")
            .style.display = "block";

        const music = document.getElementById("backgroundMusic");
        if (music) {
            music.volume = 1;
            const attempt = music.play();
            if (attempt && typeof attempt.catch === "function") {
                attempt.catch(() => {});
            }
        }

    }else{
        alert("❌ كلمة السر غلط");
    }
}


function createHeart(){

    let heart = document.createElement('div');

    heart.classList.add('heart');

    heart.innerHTML = '💜';

    heart.style.left =
        Math.random()*100 + 'vw';

    heart.style.animationDuration =
        (Math.random()*5+5) + 's';

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);
}

setInterval(createHeart,400);



function openMemories() {
    // احفظ موضع الأغنية قبل الانتقال حتى تكمل من نفس الثانية.
    const music = document.getElementById("backgroundMusic");
    if (music && Number.isFinite(music.currentTime)) {
        sessionStorage.setItem("adhamSamaSongTime", String(music.currentTime));
    }
    window.location.href = "memories.html";
}
