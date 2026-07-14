// ===============================
// Earthquake Safety Game
// script.js - Part 1
// ===============================

// عناصر صفحه
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const gameOverScreen = document.getElementById("gameOverScreen");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const scoreElement = document.getElementById("score");
const errorElement = document.getElementById("errors");
const recordElement = document.getElementById("record");

const stageNumber = document.getElementById("stageNumber");
const totalStage = document.getElementById("totalStage");

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const messageElement = document.getElementById("message");

const finalScore = document.getElementById("finalScore");
const bestScore = document.getElementById("bestScore");

const progressBar = document.getElementById("progressBar");
const popup = document.getElementById("popup");

// متغیرهای بازی
let score = 0;
let errors = 0;
let currentQuestion = 0;

const MAX_ERRORS = 5;

// رکورد
let record = Number(localStorage.getItem("earthquakeRecord")) || 0;
recordElement.textContent = record;

// سوال‌ها
const questions = [

{
question:"هنگام وقوع زلزله داخل خانه بهترین کار چیست؟",
answers:[
"رفتن زیر میز محکم",
"دویدن به حیاط",
"استفاده از آسانسور",
"ایستادن کنار پنجره"
],
correct:0,
message:"آفرین! هنگام زلزله زیر میز محکم پناه بگیر."
},

{
question:"هنگام زلزله نباید کنار چه چیزی بایستیم؟",
answers:[
"دیوار داخلی",
"میز محکم",
"پنجره",
"ستون"
],
correct:2,
message:"شیشه ممکن است بشکند."
},

{
question:"بعد از پایان زلزله چگونه از ساختمان خارج شویم؟",
answers:[
"با آسانسور",
"با پله",
"از پنجره",
"بدون توجه"
],
correct:1,
message:"همیشه از پله استفاده کن."
},

{
question:"در مدرسه هنگام زلزله چه کاری درست است؟",
answers:[
"پناه گرفتن زیر نیمکت",
"دویدن",
"رفتن کنار پنجره",
"ایستادن روی صندلی"
],
correct:0,
message:"بهترین کار پناه گرفتن زیر نیمکت است."
},

{
question:"اگر در آشپزخانه باشیم باید ...",
answers:[
"از اجاق دور شویم",
"کنار کابینت شیشه‌ای بایستیم",
"پنجره را باز کنیم",
"آسانسور را صدا بزنیم"
],
correct:0,
message:"دور شدن از وسایل خطرناک بهترین کار است."
},

{
question:"اگر بیرون از ساختمان باشیم باید ...",
answers:[
"از ساختمان فاصله بگیریم",
"زیر بالکن بایستیم",
"کنار تیر برق برویم",
"به داخل ساختمان بدویم"
],
correct:0,
message:"از ساختمان‌ها فاصله بگیر."
},

{
question:"بعد از زلزله باید ...",
answers:[
"به اخبار گوش کنیم",
"دوباره وارد ساختمان شویم",
"با آسانسور بالا برویم",
"کنار شیشه بایستیم"
],
correct:0,
message:"اخبار و هشدارهای رسمی را دنبال کن."
},

{
question:"بهترین محل پناه گرفتن چیست؟",
answers:[
"زیر میز محکم",
"کنار پنجره",
"بالکن",
"راه پله"
],
correct:0,
message:"زیر میز بهترین انتخاب است."
},

{
question:"اگر برق قطع شد باید ...",
answers:[
"آرامش خود را حفظ کنیم",
"فریاد بزنیم",
"بدویم",
"آسانسور را امتحان کنیم"
],
correct:0,
message:"آرامش مهم‌ترین کار است."
},

{
question:"بعد از زلزله اگر بوی گاز احساس کردی ...",
answers:[
"محل را ترک کن",
"کبریت روشن کن",
"اجاق را روشن کن",
"پنجره را ببند"
],
correct:0,
message:"از هرگونه شعله دوری کن."
},

{
question:"هنگام زلزله در خیابان باید از چه چیزی دور شد؟",
answers:[
"تیر برق",
"فضای باز",
"پارک",
"زمین خالی"
],
correct:0,
message:"تیر برق خطرناک است."
},

{
question:"اگر در خودرو هستی ...",
answers:[
"در محل امن توقف کن",
"سرعت را زیاد کن",
"از پل عبور کن",
"کنار ساختمان توقف کن"
],
correct:0,
message:"در جای امن توقف کن."
},

{
question:"کدام کار اشتباه است؟",
answers:[
"استفاده از آسانسور",
"پناه گرفتن",
"حفظ آرامش",
"گوش دادن به راهنما"
],
correct:0,
message:"هرگز از آسانسور استفاده نکن."
},

{
question:"بعد از زلزله باید ...",
answers:[
"به مصدومان کمک کنیم",
"بی‌توجه باشیم",
"داخل ساختمان بدویم",
"کنار دیوار ترک خورده بایستیم"
],
correct:0,
message:"در صورت توان به دیگران کمک کن."
},

{
question:"کدام وسیله می‌تواند کمک کند؟",
answers:[
"چراغ قوه",
"اسباب‌بازی",
"تلویزیون",
"تاب"
],
correct:0,
message:"چراغ قوه در مواقع اضطراری مفید است."
},

{
question:"کوله اضطراری شامل چیست؟",
answers:[
"آب و کمک‌های اولیه",
"فقط لباس",
"فقط کتاب",
"اسباب‌بازی"
],
correct:0,
message:"آب و جعبه کمک‌های اولیه ضروری هستند."
},

{
question:"هنگام زلزله باید ...",
answers:[
"آرام باشیم",
"هول شویم",
"بدویم",
"فریاد بزنیم"
],
correct:0,
message:"آرامش باعث تصمیم بهتر می‌شود."
},

{
question:"اگر سقف در حال ریزش بود ...",
answers:[
"از سر محافظت کن",
"کنار پنجره برو",
"آسانسور سوار شو",
"بدو"
],
correct:0,
message:"با دست یا کیف از سر محافظت کن."
},

{
question:"بعد از زلزله نباید ...",
answers:[
"وارد ساختمان آسیب دیده شویم",
"به اخبار گوش کنیم",
"در فضای باز بمانیم",
"به دیگران کمک کنیم"
],
correct:0,
message:"ساختمان آسیب دیده خطرناک است."
},

{
question:"بهترین ویژگی یک قهرمان هنگام زلزله چیست؟",
answers:[
"آرامش و آگاهی",
"ترس",
"عجله",
"بی‌توجهی"
],
correct:0,
message:"تو هم می‌توانی یک قهرمان ایمنی باشی."
}

];

totalStage.textContent = questions.length;

// ادامه منطق بازی در بخش دوم...// ===============================
// script.js - Part 2
// نمایش سوال و بررسی پاسخ
// ===============================

// شروع بازی
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);

function startGame(){

    startScreen.classList.remove("active");
    gameOverScreen.classList.remove("active");

    gameScreen.classList.add("active");

    score = 0;
    errors = 0;
    currentQuestion = 0;

    updateScore();

    loadQuestion();

}

// نمایش سوال

function loadQuestion(){

    messageElement.innerHTML = "";

    const q = questions[currentQuestion];

    stageNumber.textContent = currentQuestion + 1;

    questionElement.textContent = q.question;

    progressBar.style.width =
    ((currentQuestion) / questions.length) * 100 + "%";

    answersElement.innerHTML = "";

    q.answers.forEach((answer,index)=>{

        const btn = document.createElement("button");

        btn.textContent = answer;

        btn.onclick = ()=>checkAnswer(index);

        answersElement.appendChild(btn);

    });

}

// بررسی پاسخ

function checkAnswer(index){

    const q = questions[currentQuestion];

    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach(btn=>btn.disabled=true);

    if(index===q.correct){

        score += 20;

        buttons[index].classList.add("correct");

        messageElement.innerHTML=
        "<div class='success'>✅ "+q.message+"</div>";

        showPopup("🎉 آفرین!");

    }

    else{

        errors++;

        buttons[index].classList.add("wrong");

        buttons[q.correct].classList.add("correct");

        messageElement.innerHTML=
        "<div class='fail'>❌ اشتباه! "+q.message+"</div>";

        showPopup("⚠️ دوباره تلاش کن");

        document.body.classList.add("shake");

        setTimeout(()=>{

            document.body.classList.remove("shake");

        },500);

    }

    updateScore();

    setTimeout(nextQuestion,1800);

}

// برو به سوال بعد

function nextQuestion(){

    currentQuestion++;

    if(errors>=MAX_ERRORS){

        gameOver();

        return;

    }

    if(currentQuestion>=questions.length){

        gameOver();

        return;

    }

    loadQuestion();

}

// بروزرسانی امتیاز

function updateScore(){

    scoreElement.textContent=score;

    errorElement.textContent=errors;

    progressBar.style.width=
    ((currentQuestion)/questions.length)*100+"%";

}

// پاپ‌آپ

function showPopup(text){

    popup.textContent=text;

    popup.classList.add("show");

    setTimeout(()=>{

        popup.classList.remove("show");

    },1200);

}// ===============================
// script.js - Part 3
// پایان بازی و ذخیره رکورد
// ===============================

// پایان بازی
function gameOver() {

    gameScreen.classList.remove("active");
    gameOverScreen.classList.add("active");

    finalScore.textContent = score;

    // اگر رکورد جدید ثبت شد
    if (score > record) {

        record = score;

        localStorage.setItem("earthquakeRecord", record);

        popup.textContent = "🏆 رکورد جدید ثبت شد!";

        popup.classList.add("show");

        setTimeout(() => {
            popup.classList.remove("show");
        }, 2500);

    }

    bestScore.textContent = record;
    recordElement.textContent = record;

}

// شروع دوباره بازی
function restartGame() {

    score = 0;
    errors = 0;
    currentQuestion = 0;

    scoreElement.textContent = "0";
    errorElement.textContent = "0";

    progressBar.style.width = "0%";

    messageElement.innerHTML = "";

    gameOverScreen.classList.remove("active");
    startScreen.classList.add("active");

}

// نمایش رکورد هنگام باز شدن صفحه
window.addEventListener("load", () => {

    record = Number(localStorage.getItem("earthquakeRecord")) || 0;

    recordElement.textContent = record;

    if(bestScore){
        bestScore.textContent = record;
    }

});

// جلوگیری از کلیک‌های پشت سر هم
answersElement.addEventListener("click", function(e){

    if(e.target.tagName !== "BUTTON") return;

    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach(btn=>{

        btn.disabled = true;

    });

});

// پیام خوش‌آمدگویی
console.log("🎮 بازی ایمنی در زلزله آماده اجرا است.");