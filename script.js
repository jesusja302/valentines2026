document.addEventListener("DOMContentLoaded", function () {

  // ===== Floating hearts in the background =====
  function createBackgroundHeart() {
    var heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💖";

    heart.style.left = (Math.random() * 100) + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    heart.style.fontSize = (Math.random() * 20 + 20) + "px";

    document.body.appendChild(heart);

    setTimeout(function () {
      document.body.removeChild(heart);
    }, 6000);
  }

  // continuously spawn background hearts
  setInterval(createBackgroundHeart, 400);

  // ===== No button dodging =====
  var noBtn = document.getElementById("noBtn");
  if (noBtn) {
    noBtn.addEventListener("click", function(e) {
      e.preventDefault();
      var x = Math.random() * 70;
      var y = Math.random() * 70;
      noBtn.style.position = "fixed";
      noBtn.style.left = x + "vw";
      noBtn.style.top = y + "vh";
      noBtn.style.transition = "all 0.3s ease";
    });
  }

  // ===== Yes button behavior =====
  var yesBtn = document.getElementById("yesBtn");
  var video = document.getElementById("valentineVideo");
  var celebrationInterval;

  // Spawn confetti/hearts for celebration
  function spawnCelebration() {
    var container = document.getElementById("celebration");
    if (!container) return;

    var symbols = ["💖", "💘", "❤️", "💕", "💞", "🎉"];
    var symbol = symbols[Math.floor(Math.random() * symbols.length)];

    var item = document.createElement("div");
    item.className = "celebration-item";
    item.innerHTML = symbol;

    item.style.left = Math.random() * 100 + "vw";
    item.style.fontSize = (Math.random() * 30 + 20) + "px";
    item.style.color = ["#ff4d6d","#ff7fa0","#ffb3c6","#ffe6f0"][Math.floor(Math.random()*4)];

    container.appendChild(item);

    setTimeout(function() {
      container.removeChild(item);
    }, 3000);
  }

  function startCelebration() {
    celebrationInterval = setInterval(spawnCelebration, 150);
  }

  function stopCelebration() {
    clearInterval(celebrationInterval);
  }

  // Handle Yes click
  if (yesBtn && video) {
    yesBtn.addEventListener("click", function(e) {
      e.preventDefault();

      // hide the question/buttons
      var centerDiv = document.querySelector(".center");
      if (centerDiv) centerDiv.style.display = "none";

      // show and play video
      video.style.display = "block";
      video.play().catch(function(err){console.log(err);});

      // start celebration overlay
      startCelebration();

      // when video ends, either redirect or replace text
      video.addEventListener("ended", function() {
        stopCelebration();

        // ===== Option 1: redirect =====
        window.location.href = "thankyou.html";

        // ===== Option 2: replace text in same page =====
        //document.body.innerHTML = '
        //  <div style="text-align:center; padding-top: 350px; font-family: Momo-Signature;">
        //    <h1>omg thank you! 💖</h1>
        //    <p>can't wait to clap your cheeks! 🎉</p>
        //  </div>
        //`;
      });
    });
  }

});
