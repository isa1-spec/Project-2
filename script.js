const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  if (localStorage.getItem("isa-theme") === "light") {
    document.documentElement.classList.add("light-theme");
  }

  function updateThemeButton() {
    const isLight = document.documentElement.classList.contains("light-theme");

    themeToggle.textContent = isLight
      ? "Switch to dark mode"
      : "Switch to light mode";

    themeToggle.setAttribute("aria-pressed", String(isLight));
  }

  updateThemeButton();

  themeToggle.addEventListener("click", function () {
    document.documentElement.classList.toggle("light-theme");

    const isLight = document.documentElement.classList.contains("light-theme");
    localStorage.setItem("isa-theme", isLight ? "light" : "dark");

    updateThemeButton();
  });
}

const truthButton = document.getElementById("truth-button");
const critters = document.getElementById("critters");

if (truthButton && critters) {
  truthButton.addEventListener("click", function () {
    const isOpening = critters.hidden;

    critters.hidden = !isOpening;
    truthButton.setAttribute("aria-expanded", String(isOpening));

    truthButton.textContent = isOpening
      ? "Hide the little critters"
      : "Click here for the truth";
  });
}

const collageImages = [
  {
    src: "images/believeitornot.jpg",
    alt: "Surrealist collage showing fish, eyes, mouths, bold text reading curioddities, and towing service business cards.",
    caption: "Believe It or Not!",
    sound: "audio/believeitornot.mp3"
  },
  {
    src: "images/bathroomscene.jpg",
    alt: "Surrealist collage showing a man's face being stretched, a tattooed older woman, fish, puppets, text reading seriously weird, a parakeet, rats, and werewolves.",
    caption: "A scene from this guy's bathroom.",
    sound: "audio/bathroomscene.mp3"
  },
  {
    src: "images/analog.jpg",
    alt: "Surrealist collage showing a line drawing, teeth, fish, water, a bathtub, small text, and bugs.",
    caption: "Analog",
    sound: "audio/analog.mp3"
  },
  {
    src: "images/castro_baby.jpg",
    alt: "Surrealist collage showing a chest on fire, a bloodied doll head, fish, and clay.",
    caption: "Castro Baby",
    sound: "audio/castro_baby.mp3"
  },
  {
    src: "images/conjoinedkittens.jpg",
    alt: "Surrealist collage showing conjoined kittens, robot parts, birds, a snake, foxes, a phone, and a mouth.",
    caption: "Conjoined Kittens",
    sound: "audio/conjoinedkittens.mp3"
  },
  {
    src: "images/marysboy.jpg",
    alt: "Surrealist collage showing Michelangelo's Pieta, a snake, snowy mountains, tiger cubs, and bees.",
    caption: "Mary Had a Little Boy",
    sound: "audio/marysboy.mp3"
  }
];

const collageImage = document.getElementById("collage-image");
const imageCaption = document.getElementById("image-caption");
const dots = document.querySelectorAll(".carousel-dot");
const previousImageButton = document.getElementById("previous-image");
const nextImageButton = document.getElementById("next-image");
const randomArtworkButton = document.getElementById("random-artwork");

const audioButton = document.getElementById("audio-button");
const audioContent = document.getElementById("audio-content");
const collageAudio = document.getElementById("collage-audio");
const soundName = document.getElementById("sound-name");

if (
  collageImage &&
  imageCaption &&
  previousImageButton &&
  nextImageButton &&
  collageAudio &&
  soundName
) {
  let currentImage = 0;

  function showImage(index) {
    currentImage = (index + collageImages.length) % collageImages.length;
    const artwork = collageImages[currentImage];

    collageImage.src = artwork.src;
    collageImage.alt = artwork.alt;
    imageCaption.textContent = artwork.caption;

    dots.forEach(function (dot, dotIndex) {
      dot.classList.toggle("active", dotIndex === currentImage);
    });

    collageAudio.pause();
    collageAudio.src = artwork.sound;
    collageAudio.load();

    soundName.textContent = "Sound file: " + artwork.sound;
  }

  previousImageButton.addEventListener("click", function () {
    showImage(currentImage - 1);
  });

  nextImageButton.addEventListener("click", function () {
    showImage(currentImage + 1);
  });

  dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      showImage(index);
    });
  });

  if (randomArtworkButton) {
    randomArtworkButton.addEventListener("click", function () {
      let randomIndex;

      do {
        randomIndex = Math.floor(Math.random() * collageImages.length);
      } while (randomIndex === currentImage && collageImages.length > 1);

      showImage(randomIndex);
    });
  }

  if (audioButton && audioContent) {
    audioButton.addEventListener("click", function () {
      const isOpening = audioContent.hidden;

      audioContent.hidden = !isOpening;
      audioButton.setAttribute("aria-expanded", String(isOpening));

      audioButton.textContent = isOpening
        ? "Hide audio"
        : "Listen to me!";
    });
  }

  showImage(0);
}
