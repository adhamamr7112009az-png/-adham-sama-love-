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


// عداد مدة الارتباط: 9 سبتمبر 2026، الساعة 2:06 صباحًا
let anniversaryTimer = null;

function showAnniversary() {
    const section = document.getElementById("anniversary");
    section.classList.remove("hidden");
    updateAnniversaryCounter();

    if (anniversaryTimer === null) {
        anniversaryTimer = setInterval(updateAnniversaryCounter, 1000);
    }

    section.scrollIntoView({ behavior: "smooth", block: "center" });
}

function updateAnniversaryCounter() {
    // يُستخدم التوقيت المحلي للجهاز، وبالتالي يظهر الموعد كما هو في مصر.
    const start = new Date(2026, 8, 9, 2, 6, 0);
    const now = new Date();
    let diff = Math.max(0, now.getTime() - start.getTime());

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
