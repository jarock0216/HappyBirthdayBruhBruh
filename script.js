const blowBtn = document.getElementById("blowBtn");

const candles = document.querySelectorAll(".number-candle");

blowBtn.addEventListener("click", () => {

  candles.forEach((candle, i) => {

    setTimeout(() => {

      candle.style.opacity = "0.5";
      candle.style.transform = "translateY(6px)";
      candle.style.filter = "grayscale(1)";

    }, i * 200);

  });

  blowBtn.textContent =
    "Wish sent to Halloween Town 🎃";
});