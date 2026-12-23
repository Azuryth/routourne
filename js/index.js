document.addEventListener('DOMContentLoaded', function () {
    let duration = 6900;
    let throwConfetti = true;
    let style = window.getComputedStyle(document.body);
    let itemsMain = style.getPropertyValue("--_items-main");
    let itemsSandouiche = style.getPropertyValue("--_items-sandouiche");
    let itemsBurger = style.getPropertyValue("--_items-burger");
    let itemsPates = style.getPropertyValue("--_items-pates");
    let items;
    let currentIndex;
    let currentItem = "";
    let currentButton;
    let currentWheel;
    let supportDisplay;
    let wheelDisplayed = "false";
    let date = new Date();
    let day = date.getDate();
    let month = date.getMonth() + 1;
    const confettiColors = ["#d6a724", "#decea2", "#dbd6c8", "#e6c50e"];

    var mp3Patates = new Audio('mp3/patates.mp3');
    var mp3Pates = new Audio('mp3/pates.mp3');
    var mp3Sandwich = new Audio('mp3/sandwich.mp3');
    var mp3Pizza = new Audio('mp3/pizza.mp3');
    var mp3Boulette = new Audio('mp3/boulette.mp3');
    var mp3King = new Audio('mp3/king.mp3');
    var mp3Bourguignon = new Audio('mp3/bourguignon.mp3');
    var mp3Chips = new Audio('mp3/chips.mp3');
    var mp3Fin = new Audio('mp3/fin.mp3');
    var mp3Clap = new Audio('mp3/clap.mp3'); 
    var mp3Pauvres = new Audio('mp3/pauvres.mp3'); 

    var launchArray = ['mp3/coin.mp3', 'mp3/honk.mp3', 'mp3/blarh.mp3', 'mp3/ouhou.mp3'];

    var lights = document.getElementsByClassName("light");

    function noAnimation(classArray) {
      for (var i = 0, len = classArray.length; i < len; i++) {
        classArray[i].style["animation"] = "none";
      }
    }

    if (month === 12 || (month === 1 && day < 7)) {
      document.title = "La routourne du repas de noël";
      document.getElementById("noel").style.visibility = "visible";
      document.getElementById("snow").style.visibility = "visible";
      document.getElementById("spotlights").style.visibility = "hidden";
      document.getElementById("sl1").style.animation = "none";
      document.getElementById("sl2").style.animation = "none";
      document.getElementById("sl3").style.animation = "none";
      document.getElementById("sl4").style.animation = "none";
      document.getElementById("display").style.border =
        "solid rgb(70, 60, 80) 0.2vw";
      document.body.style.background = "rgb(35, 30, 40)";
      confettiColors[0] = "#ffffff";
      confettiColors[1] = "#bf1111";
      confettiColors[2] = "#08853e";
      confettiColors[3] = "#d49d06";
    } else {
      noAnimation(lights);
      document.getElementById("snow").style.animationName = "unset";
    }

    function toggleSupport() {
    if (supportDisplay) {
        document.getElementById("arm").style.transform = "rotate(104deg)";
        document.getElementById("arm").style.top = "-70%";
        currentItem = "";
        supportDisplay = false;
    } else if (!supportDisplay) {
        document.getElementById("arm").style.transform = "rotate(0)";
        document.getElementById("arm").style.top = "-3%";
        supportDisplay = true;
    }
    }

    function toggleWheel(option, wheel) {
    if (option === "display") {
        if (wheelDisplayed != "false") {
        document.getElementById(wheelDisplayed).style.left = "150%";
        }
        document.getElementById(wheel).style.left = "35%";
        wheelDisplayed = wheel;
    } else if (option === "hide") {
        document.getElementById(wheel).style.left = "150%";
        wheelDisplayed = "false";
    }
    }

    function blinkCurrent(currentFixedIndex, wheel) {
      let originalColor = window
        .getComputedStyle(document.getElementById(currentFixedIndex).parentElement)
        .getPropertyValue("background-color");

      //var parts = document.getElementById(wheel).getElementsByClassName('part')

      //for (var i = 0; i < parts.length; i++) {
          //parts[i].style.animationName = 'unset';
      //}

      //document.getElementById(currentFixedIndex).parentElement.style.animationName = 'font-red'
      
      const blinkInterval = setInterval(() => {
        document.getElementById(currentFixedIndex).parentElement.style.background =
        document.getElementById(currentFixedIndex).parentElement.style
            .background === "linen"
            ? originalColor
            : "linen";
    }, 150);

    setTimeout(() => {
      clearInterval(blinkInterval);
      document.getElementById(currentFixedIndex).parentElement.style.background =
      originalColor;
      
      //for (var i = 0; i < parts.length; i++) {
          //parts[i].style.animationName = 'font-color';
      //}
    }, 1500);
    }

    function wheelOfFortune(selector) {
    const node = document.querySelector(selector);
    if (!node) return;

    const spin = node.querySelector("button");
    const wheel = node.querySelector("ul");
    let animation;

    let previousEndDegreeMain = 0;
    let previousEndDegreeSandouiche = 0;
    let previousEndDegreeBurger = 0;
    let previousEndDegreePates = 0;

    spin.addEventListener("click", () => {
        if (animation) {
        animation.cancel(); // Reset the animation if it already exists
        }
        const randomSound = new Audio(launchArray[Math.floor(Math.random() * launchArray.length)]);
        randomSound.play();
        const randomAdditionalDegrees = Math.random() * 360 + 1800;

        currentButton = event.target.parentElement.id;
        if (
        currentButton === "main" ||
        currentButton === "sandouiche" ||
        currentButton === "burger" ||
        currentButton === "pates"
        ) {
        currentButton = event.target.id;
        }
        
        currentWheel = currentButton.slice(0,-4);
      
        let previousEndDegree;
        if (currentButton === "main-btn") {
        previousEndDegree = previousEndDegreeMain;
        } else if (currentButton === "sandouiche-btn") {
        previousEndDegree = previousEndDegreeSandouiche;
        } else if (currentButton === "burger-btn") {
        previousEndDegree = previousEndDegreeBurger;
        } else if (currentButton === "pates-btn") {
        previousEndDegree = previousEndDegreePates;
        }
        const newEndDegree = previousEndDegree + randomAdditionalDegrees;

        animation = wheel.animate(
        [
            { transform: `rotate(${previousEndDegree}deg)` },
            { transform: `rotate(${newEndDegree}deg)` }
        ],
        {
            duration: duration,
            direction: "normal",
            easing: "cubic-bezier(0.440, -0.205, 0.000, 1.069)",
            fill: "forwards",
            iterations: 1
        }
        );
        if (currentButton === "main-btn") {
        previousEndDegreeMain = newEndDegree;
        items = itemsMain;
        } else if (currentButton === "sandouiche-btn") {
        previousEndDegreeSandouiche = newEndDegree;
        items = itemsSandouiche;
        } else if (currentButton === "burger-btn") {
        previousEndDegreeBurger = newEndDegree;
        items = itemsBurger;
        } else if (currentButton === "pates-btn") {
        previousEndDegreePates = newEndDegree;
        items = itemsPates;
        }

        let range = 360 / items;
        let currentPosition = newEndDegree % 360;
        let currentRawIndex = currentPosition / range - parseInt(items) / 4 + 0.5;
        if (currentRawIndex > items) {
        currentRawIndex = currentRawIndex - parseInt(items);
        } else if (currentRawIndex <= 0) {
        currentRawIndex = currentRawIndex + parseInt(items);
        }
        currentIndex = Math.ceil(currentRawIndex);
        if (currentButton === "sandouiche-btn") {
        currentIndex = "s" + Math.ceil(currentRawIndex);
        } else if (currentButton === "burger-btn") {
        currentIndex = "b" + Math.ceil(currentRawIndex);
        } else if (currentButton === "pates-btn") {
        currentIndex = "p" + Math.ceil(currentRawIndex);
        }
        currentItem = document.getElementById(currentIndex).textContent;
    });
    }

    // Usage
    wheelOfFortune("#main");

    const mainButton = document.getElementById("main-btn");

    wheelOfFortune("#sandouiche");

    const sandouicheButton = document.getElementById("sandouiche-btn");

    wheelOfFortune("#burger");

    const burgerButton = document.getElementById("burger-btn");

    wheelOfFortune("#pates");

    const patesButton = document.getElementById("pates-btn");

    displaySandouiche.addEventListener("click", () => {
    if (
        !currentItem.includes("Sandouiche") &&
        !currentItem.includes("Hemptinne") &&
        !currentItem.includes("Loco") &&
        !currentItem.includes("Adant") &&
        !currentItem.includes("P'tit gourmand")
    ) {
        toggleWheel("display", "sandouiche");
        currentItem = "Sandouiche";
        if (!supportDisplay) {
        toggleSupport();
        }
    } else if (
        currentItem.includes("Sandouiche") ||
        currentItem.includes("Hemptinne") ||
        currentItem.includes("Loco") ||
        currentItem.includes("Adant") ||
        currentItem.includes("P'tit gourmand")
    ) {
        toggleWheel("hide", "sandouiche");
        if (supportDisplay) {
        toggleSupport();
        }
    }
    });

    hideArroser.addEventListener("click", () => {
    document.getElementById("arroser").style.visibility = "hidden";
    });

    displayBurger.addEventListener("click", () => {
    if (!currentItem.includes("Burger") && !currentItem.includes("Mac Donalds")) {
        toggleWheel("display", "burger");
        currentItem = "Burger";
        if (!supportDisplay) {
        toggleSupport();
        }
    } else if (
        currentItem.includes("Burger") ||
        currentItem.includes("Mac Donalds")
    ) {
        toggleWheel("hide", "burger");
        currentItem = "";
        if (supportDisplay) {
        toggleSupport();
        }
    }
    });

    displayPates.addEventListener("click", () => {
    if (
        !currentItem.toLowerCase().includes("pâtes") &&
        !currentItem.includes("Past'amore") &&
        !currentItem.toLowerCase().includes("pasta")
    ) {
        toggleWheel("display", "pates");
        currentItem = "Pâtes";
        if (!supportDisplay) {
        toggleSupport();
        }
    } else if (
        currentItem.toLowerCase().includes("pâtes") ||
        currentItem.includes("Past'amore") ||
        currentItem.toLowerCase().includes("pasta")
    ) {
        toggleWheel("hide", "pates");
        currentItem = "";
        if (supportDisplay) {
        toggleSupport();
        }
    }
    });

    sandouicheButton.addEventListener("click", () => {
    setTimeout(function () {
        blinkCurrent(currentIndex, currentWheel);
    }, duration);
    });

    burgerButton.addEventListener("click", () => {
    setTimeout(function () {
        blinkCurrent(currentIndex, currentWheel);
    }, duration);
    });

    patesButton.addEventListener("click", () => {
    setTimeout(function () {
        blinkCurrent(currentIndex, currentWheel);
    }, duration);
    });

    mainButton.addEventListener("click", () => {
    let currentFixedItem = currentItem;

    if (wheelDisplayed != "false") {
        if (!currentItem.includes("Sandouiche")) {
        toggleWheel("hide", "sandouiche");
        }
        if (!currentItem.includes("Burger")) {
        toggleWheel("hide", "burger");
        }
        if (!currentItem.includes("Pâtes")) {
        toggleWheel("hide", "pates");
        }
    }

    if (
        !currentItem.includes("Sandouiche") &&
        !currentItem.includes("Burger") &&
        !currentItem.includes("Pâtes")
    ) {
        if (supportDisplay) {
        toggleSupport();
        }
    }

    setTimeout(function () {
        if (
        !currentFixedItem.includes("Salade") &&
        !currentFixedItem.includes("On jeûne")
        ) {
        blinkCurrent(currentIndex, currentWheel);
        }

        if (currentFixedItem.includes("Frites")) {
            mp3Patates.play();
        } else if (currentFixedItem.includes("Pizza")) {
            mp3Pizza.play();
        } else if (currentFixedItem.includes("Sushis")) {
            mp3Pauvres.play();
        } else if (currentFixedItem.includes("boulette")) {
            mp3Boulette.play();
        } else if (currentFixedItem.includes("Poke")) {
            mp3Bourguignon.play();
        } else if (currentFixedItem.includes("Tacos")) {
            mp3Chips.play();
        } else if (currentFixedItem.includes("Sothy")) {
            mp3Fin.play();
        } else if (currentFixedItem.includes("Cat's")) {
            mp3Clap.play();
        }

        if (currentFixedItem.includes("Salade")) {
        document.querySelector("button#main-btn").click();
        } else if (currentFixedItem.includes("On jeûne")) {
        if (confirm("Quand même pas... On relance ?")) {
            document.querySelector("button#main-btn").click();
        }
        } else if (currentItem.includes("Sandouiche")) {
            mp3Sandwich.play();
        toggleWheel("display", "sandouiche");
        if (!supportDisplay) {
            toggleSupport();
        }
        } else if (currentItem.includes("Burger")) {
            mp3King.play();
        toggleWheel("display", "burger");
        if (!supportDisplay) {
            toggleSupport();
        }
        } else if (currentItem.includes("Pâtes")) {
            mp3Pates.play();
        toggleWheel("display", "pates");
        if (!supportDisplay) {
            toggleSupport();
        }
        }
    }, duration);

    if (
        !currentFixedItem.includes("On jeûne") &&
        !currentFixedItem.includes("Salade") &&
        throwConfetti
    ) {
        setTimeout(function () {
        const duration = 1600;
        const end = Date.now() + duration;

        // Continuous confetti burst animation
        (function frame() {
            // Left side confetti
            confetti({
            particleCount: 6,
            angle: 60,
            spread: 75,
            origin: { x: 0 },
            colors: confettiColors,
            zIndex: 100
            });

            // Right side confetti
            confetti({
            particleCount: 6,
            angle: 120,
            spread: 75,
            origin: { x: 1 },
            colors: confettiColors,
            zIndex: 100
            });

            // Keep looping until duration ends
            if (Date.now() < end) {
            requestAnimationFrame(frame);
            }
        })();
        }, duration);
    }
    });
});
