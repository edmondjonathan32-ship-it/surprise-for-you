function checkPassword() {
  let password = document.getElementById("password").value;

  if (password === "29/06/2024") {
    // afficher les rideaux
    document.getElementById("curtain-left").style.display = "block";
    document.getElementById("curtain-right").style.display = "block";

    // cacher login
    document.getElementById("login").style.display = "none";

    // afficher le jardin
    document.getElementById("website").style.display = "block";

    // musique
    document.getElementById("birthdaySong").play();
function toggleMusic() {
  let song = document.getElementById("birthdaySong");

  if (song.paused) {
    song.play();
  } else {
    song.pause();
  }
}
    // animation rideau
    setTimeout(() => {
      document.getElementById("curtain-left").style.transform =
        "translateX(-100%)";

      document.getElementById("curtain-right").style.transform =
        "translateX(100%)";
    }, 500);

    typeWriter();
    calculateDays();
  } else {
    alert("Contraseña incorrecta ❤️");
  }
}
function showMessage(number) {
  let box = document.getElementById("secretMessage");

  let photo = document.getElementById("surprisePhoto");

  photo.style.display = "none";

  if (number === 1) {
    box.innerHTML = "🌸 Gracias por hacerme sonreír siempre.";
  }

  if (number === 2) {
    box.innerHTML = "🌷 Eres una de las personas más amables que conozco..";
  }

  if (number === 3) {
    box.innerHTML = "🌹 Feliz cumpleaños Maryi ❤️";

    photo.style.display = "block";
  }
}

let text =
  "¡Feliz cumpleaños! 🥳🎂 Hoy es tu día y me alegra muchísimo por ti. Espero que este nuevo año de tu vida te traiga toda la felicidad que mereces: paz, amor, éxito e infinitas razones para sonreír. ✨ Eres una persona increíble, con un corazón excepcional y un alma hermosa. Tu bondad, tu dulzura, tu paciencia y la manera en que haces felices a los demás son solo algunas de las cosas que te hacen tan especial. Sigue siendo siempre esa persona radiante y auténtica. Nunca pierdas esa costumbre de hacer sonreír a quienes te rodean, porque eso es también lo que te hace único. Que Dios esté contigo, te proteja, te abra puertas maravillosas en la vida y bendiga cada uno de tus éxitos. Dios te ama. 🙏🏽 Te deseo una vida llena de felicidad, salud, amor y descubrimientos maravillosos. ¡Feliz cumpleaños de nuevo! 🤍🥳 ❤️ ";

let i = 0;

function typeWriter() {
  if (i < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(i);

    i++;

    setTimeout(typeWriter, 50);
  }
}

function calculateDays() {
  let startDate = new Date("2024-09-03");
  let today = new Date();

  let years = today.getFullYear() - startDate.getFullYear();
  let months = today.getMonth() - startDate.getMonth();
  let days = today.getDate() - startDate.getDate();

  if (days < 0) {
    months--;
    let previousMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0,
    ).getDate();
    days += previousMonth;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById("daysTogether").innerHTML =
    `🌸 Friends for ${years} Year${years !== 1 ? "s" : ""}, ${months} Month${months !== 1 ? "s" : ""}, and ${days} Day${days !== 1 ? "s" : ""} ❤️`;
}
function openLetter() {
  document.getElementById("secretLetter").style.display = "block";

  document.getElementById("secretLetter").scrollIntoView({
    behavior: "smooth",
  });
}
function showFinalScreen() {
  document.getElementById("finalScreen").style.display = "flex";

  typeFinalMessage();
}

let finalMessage =
  "¡Feliz cumpleaños de nuevo!Hoy no es solo una celebración de tu nacimiento, sino también una celebración de la alegría, la bondad y la luz que traes a la vida de las personas que te rodean.Gracias por cada risa, cada recuerdo, cada conversación y cada momento que hemos compartido.Espero que este nuevo año de tu vida te traiga felicidad, éxito, salud e incontables recuerdos hermosos. Solo quiero que sepas que, en lo más profundo, siempre has significado el mundo para mí... y siempre lo significarás. Eres una de las personas más especiales que he conocido jamás.Sin importar a dónde nos lleve la vida, siempre tendrás un lugar especial en mi corazón.¡Feliz 20 aniversario, Maryi! ❤️";
let finalIndex = 0;

function typeFinalMessage() {
  if (finalIndex < finalMessage.length) {
    document.getElementById("finalText").innerHTML +=
      finalMessage.charAt(finalIndex);

    finalIndex++;

    setTimeout(typeFinalMessage, 60);
  }
}
function openPhoto(src) {
  document.getElementById("photoViewer").style.display = "flex";

  document.getElementById("bigPhoto").src = src;
}

function closePhoto() {
  document.getElementById("photoViewer").style.display = "none";
}
function showLovePage() {
  document.getElementById("finalScreen").style.display = "none";

  document.getElementById("lovePage").style.display = "flex";

  setTimeout(function () {
    document.getElementById("hugSection").style.display = "block";
  }, 6000);
}
function playSong(index) {
  player.src = songs[index];
  player.play();
}
