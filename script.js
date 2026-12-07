(() => {
  "use strict";
  const config = window.BIRTHDAY || {};
  document.querySelectorAll("[data-name]").forEach((el) => {
    el.textContent = config.name || "Ly";
  });
  document.querySelectorAll("[data-sender]").forEach((el) => {
    el.textContent = config.sender || "Anh của em";
  });
  if (config.birthday)
    document.querySelector("#birthday-date").textContent = config.birthday;
  if (config.message)
    document.querySelector("#private-message").textContent = config.message;
  document.title = `Gửi ${config.name || "Ly"}, chiếc thiệp anh nợ em`;
  const dialog = document.querySelector("#letter-dialog");
  let opener;
  document.querySelectorAll(".open-letter").forEach((button) =>
    button.addEventListener("click", () => {
      opener = button;
      dialog.showModal();
    }),
  );
  function closeLetter() {
    dialog.close();
    opener?.focus();
  }
  document
    .querySelector(".close-dialog")
    .addEventListener("click", closeLetter);
  document.querySelector(".close-letter").addEventListener("click", () => {
    closeLetter();
    celebrate();
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        closeLetter();
    }
  });

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(
        ".memory-copy h2,.memory-statement,.memory-copy>p:last-of-type,.memory-copy>.text-button,.letter-heading h2,.letter-heading>p,.flower,.letter-paper,.wish-copy h2,.wish-copy>p,.wish-copy>.button,.wish-art,footer>p,footer>h2",
      )
      .forEach((el) => observer.observe(el));
  }

  const candles = document.querySelector("#candles");
  const blow = document.querySelector("#blow");
  const relight = document.querySelector("#relight");
  blow.addEventListener("click", () => {
    candles.classList.add("out");
    candles.setAttribute("aria-label", "Nến đã được thổi tắt");
    document.querySelector("#wish-result").textContent =
      `Điều ước của ${config.name || "Ly"} đã được gửi đến những vì sao. Anh sẽ cùng em chờ nó thành sự thật.`;
    blow.hidden = true;
    relight.hidden = false;
    relight.focus({ preventScroll: true });
    celebrate();
  });
  relight.addEventListener("click", () => {
    candles.classList.remove("out");
    candles.setAttribute("aria-label", "Ba ngọn nến đang cháy");
    document.querySelector("#wish-result").textContent = "";
    relight.hidden = true;
    blow.hidden = false;
    blow.focus({ preventScroll: true });
  });

  const canvas = document.querySelector("#confetti");
  const ctx = canvas.getContext("2d");
  let frame = 0;
  function celebrate() {
    if (reduced.matches || !ctx) return;
    cancelAnimationFrame(frame);
    canvas.hidden = false;
    const w = innerWidth,
      h = innerHeight,
      dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ["#922f48", "#eabac1", "#efbc6e", "#fff8f2", "#697d5a"];
    const pieces = Array.from({ length: 120 }, () => ({
      x: w / 2,
      y: h * 0.55,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 13 - 4,
      angle: Math.random() * 6,
      spin: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    let start;
    let last;
    function draw(now) {
      start ??= now;
      last ??= now;
      const dt = Math.min((now - last) / 16.67, 2);
      last = now;
      ctx.clearRect(0, 0, w, h);
      pieces.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.16 * dt;
        p.angle += p.spin * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = Math.max(0, 1 - (now - start) / 3500);
        ctx.fillStyle = p.color;
        ctx.fillRect(-3, -5, 6, 10);
        ctx.restore();
      });
      if (now - start < 3500) frame = requestAnimationFrame(draw);
      else {
        ctx.clearRect(0, 0, w, h);
        canvas.hidden = true;
      }
    }
    frame = requestAnimationFrame(draw);
  }

  // Giai điệu hộp nhạc tự tạo bằng Web Audio; chỉ phát khi người xem bấm nút.
  let audio,
    master,
    timer,
    playing = false;
  let oscillators = [];
  const musicButton = document.querySelector("#music");
  const melody = [
    [72, 1],
    [76, 1],
    [79, 1.5],
    [76, 0.5],
    [74, 1],
    [77, 1],
    [81, 2],
    [79, 1],
    [76, 1],
    [74, 1],
    [72, 2],
    [67, 1],
    [72, 1],
    [76, 1],
    [74, 2],
    [72, 2],
    [null, 2],
  ];
  function scheduleMelody() {
    let time = audio.currentTime + 0.08;
    melody.forEach(([note, duration]) => {
      if (note !== null) {
        const osc = audio.createOscillator(),
          gain = audio.createGain();
        osc.type = "sine";
        osc.frequency.value = 440 * Math.pow(2, (note - 69) / 12);
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.16, time + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.42);
        osc.connect(gain);
        gain.connect(master);
        osc.start(time);
        osc.stop(time + duration * 0.42 + 0.05);
        oscillators.push(osc);
        osc.onended = () => {
          oscillators = oscillators.filter((item) => item !== osc);
          osc.disconnect();
          gain.disconnect();
        };
      }
      time += duration * 0.45;
    });
    timer = setTimeout(
      () => {
        if (playing) scheduleMelody();
      },
      (time - audio.currentTime) * 1000,
    );
  }
  musicButton.addEventListener("click", async () => {
    try {
      if (!audio) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) throw new Error("unsupported");
        audio = new Audio();
        master = audio.createGain();
        master.gain.value = 0.5;
        master.connect(audio.destination);
      }
      if (playing) {
        playing = false;
        clearTimeout(timer);
        oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {}
        });
        oscillators = [];
        await audio.suspend();
      } else {
        await audio.resume();
        playing = true;
        scheduleMelody();
      }
      musicButton.setAttribute("aria-pressed", String(playing));
      musicButton.querySelector("span").textContent = playing
        ? "Tắt nhạc"
        : "Bật nhạc";
    } catch {
      musicButton.querySelector("span").textContent = "Nhạc chưa khả dụng";
      musicButton.disabled = true;
    }
  });
})();
