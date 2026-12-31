const passwordScreen = document.getElementById("password-screen");
const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("password-input");
const passwordError = document.getElementById("password-error");
const fireworksElement = document.getElementById("fireworks");
const snowfallElement = document.getElementById("snowfall");
const shootingStarsElement = document.getElementById("shooting-stars");
const audioPlayer = document.getElementById("audio-player");
const playButton = document.getElementById("play-button");
const playIcon = playButton.querySelector(".play-icon");
const musicPlayer = document.querySelector(".music-player");
const playerStatus = document.getElementById("player-status");
const seekBar = document.getElementById("seek-bar");
const currentTimeElement = document.getElementById("current-time");
const currentLyricElement = document.getElementById("current-lyric");
const gameArena = document.getElementById("game-arena");
const fallingStarLayer = document.getElementById("falling-star-layer");
const giftBox = document.getElementById("gift-box");
const starGame = document.querySelector(".star-game");
const gameStatus = document.getElementById("game-status");
const gameStartButton = document.getElementById("game-start");
const winCelebration = document.getElementById("win-celebration");
const confettiLayer = document.getElementById("confetti-layer");
const messageUnlock = document.getElementById("message-unlock");
const unlockTrack = document.getElementById("unlock-track");
const unlockFill = document.getElementById("unlock-fill");
const unlockHandle = document.getElementById("unlock-handle");
const friendshipMessage = document.getElementById("friendship-message");
const yearFarewell = document.getElementById("year-farewell");
const storyGiftArea = document.getElementById("story-gift-area");
const storyGiftDisplay = document.getElementById("story-gift-display");
const messageToggleButton = document.getElementById("message-toggle");
const lyricAdvanceSeconds = 1;
const starsToCatch = 10;
const lyricCues = [
    { startTime: 18.56, text: "Dengarlah cinta" },
    { startTime: 21.81, text: "Hatiku remuk redam" },
    { startTime: 25.58, text: "Jika tak ada kamu" },
    { startTime: 29.35, text: "Menemani aku" },
    { startTime: 33.35, text: "" },
    { startTime: 35.42, text: "Dengarlah cinta" },
    { startTime: 38.63, text: "Kumemanggil namamu" },
    { startTime: 42.45, text: "Di setiap malamku" },
    { startTime: 46.24, text: "Kumemikirkan kamu" },
    { startTime: 49.93, text: "" },
    { startTime: 51.62, text: "Aku sepi sepi sepi sepi" },
    { startTime: 55.62, text: "Jika tak ada kamu" },
    { startTime: 59.10, text: "Aku mati mati mati mati" },
    { startTime: 63.40, text: "Jika engkau pergi" },
    { startTime: 66.93, text: "" },
    { startTime: 68.52, text: "Dengarlah kesayanganku" },
    { startTime: 72.42, text: "Jangan tinggalkan aku" },
    { startTime: 76.20, text: "Tak mampu jika ku tanpamu" },
    { startTime: 83.44, text: "Dengarlah kesayanganku" },
    { startTime: 87.27, text: "Hidup matiku untukmu" },
    { startTime: 91.18, text: "Kumohon pertahankan aku" },
    { startTime: 97.48, text: "" },
    { startTime: 101.10, text: "Dengarlah cinta" },
    { startTime: 104.33, text: "Hatiku remuk redam" },
    { startTime: 108.07, text: "Jika tak ada kamu" },
    { startTime: 111.83, text: "Menemani aku" },
    { startTime: 117.93, text: "Dengarlah cinta" },
    { startTime: 121.12, text: "Kumemanggil namamu" },
    { startTime: 125.08, text: "Di setiap malamku" },
    { startTime: 128.75, text: "Kumemikirkan kamu" },
    { startTime: 132.69, text: "" },
    { startTime: 149.18, text: "Aku sepi sepi sepi sepi" },
    { startTime: 153.08, text: "Jika tak ada kamu" },
    { startTime: 156.61, text: "Aku mati mati mati mati" },
    { startTime: 160.92, text: "Jika engkau pergi" },
    { startTime: 164.17, text: "" },
    { startTime: 166.03, text: "Dengarlah kesayanganku" },
    { startTime: 169.95, text: "Jangan tinggalkan aku" },
    { startTime: 173.76, text: "Tak mampu jika ku tanpamu" },
    { startTime: 181.03, text: "Dengarlah kesayanganku" },
    { startTime: 184.78, text: "Hidup matiku untukmu" },
    { startTime: 188.77, text: "Kumohon pertahankan aku" },
    { startTime: 196.01, text: "Dengarlah kesayanganku" },
    { startTime: 199.93, text: "Jangan tinggalkan aku" },
    { startTime: 203.71, text: "Tak mampu jika ku tanpamu" },
    { startTime: 211.04, text: "Dengarlah kesayanganku" },
    { startTime: 214.78, text: "Hidup matiku untukmu" },
    { startTime: 218.25, text: "Kumohon pertahankan aku" },
    { startTime: 225.97, text: "Dengarlah kesayanganku" },
    { startTime: 229.86, text: "Hidup matiku untukmu" },
    { startTime: 236.32, text: "" }
];
let currentLyricIndex = -2;
let starsCaught = 0;
let gameActive = false;
let starSpawnTimer = null;
let starCollisionTimer = null;
let unlockProgress = 0;
let unlockDragging = false;
let gameCompleted = false;
let messageTextHidden = false;

passwordForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (passwordInput.value !== "1205") {
        passwordError.hidden = false;
        passwordInput.select();
        return;
    }

    passwordScreen.hidden = true;
    passwordError.hidden = true;
    document.body.classList.remove("password-locked");
    passwordInput.value = "";
    try {
        await audioPlayer.play();
        playerStatus.textContent = "";
    } catch (error) {
        playerStatus.textContent = "Lagu tidak dapat diputar. Tekan tombol putar untuk mencoba lagi.";
        console.error("Audio playback after password entry failed:", error);
    }
});

messageToggleButton.addEventListener("click", () => {
    messageTextHidden = !messageTextHidden;
    friendshipMessage.querySelectorAll("p").forEach((paragraph) => {
        paragraph.hidden = messageTextHidden;
    });
    storyGiftArea.classList.toggle("is-hidden", messageTextHidden);
    messageToggleButton.textContent = messageTextHidden ? "Tampilkan teks" : "Sembunyikan teks";
    messageToggleButton.setAttribute("aria-expanded", String(!messageTextHidden));
});

function formatTime(time) {
    const totalSeconds = Number.isFinite(time) ? Math.floor(time) : 0;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
}

function updateCurrentLyric() {
    let activeIndex = -1;
    for (let index = 0; index < lyricCues.length; index += 1) {
        if (audioPlayer.currentTime + lyricAdvanceSeconds < lyricCues[index].startTime) {
            break;
        }
        activeIndex = index;
    }

    if (activeIndex === currentLyricIndex) {
        return;
    }

    currentLyricIndex = activeIndex;
    const text = activeIndex < 0 ? "....." : lyricCues[activeIndex].text || ".....";
    let letterIndex = 0;
    const lines = text === "Tak mampu jika ku tanpamu"
        ? ["Tak mampu jika", "ku tanpamu"]
        : [text];
    currentLyricElement.replaceChildren();

    for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
        if (lineIndex > 0) {
            currentLyricElement.appendChild(document.createElement("br"));
        }

        for (const character of Array.from(lines[lineIndex])) {
            if (character === " ") {
                const space = document.createElement("span");
                space.className = "lyric-space";
                space.textContent = "\u00a0";
                currentLyricElement.appendChild(space);
                continue;
            }

            const letter = document.createElement("span");
            letter.className = "lyric-letter";
            letter.textContent = character;
            letter.style.setProperty("--letter-delay", `${letterIndex * 48}ms`);
            currentLyricElement.appendChild(letter);
            letterIndex += 1;
        }
    }
}

function moveGiftBox(position) {
    const boundedPosition = Math.max(8, Math.min(92, position));
    giftBox.style.left = `${boundedPosition}%`;
}

function dropStar() {
    const star = document.createElement("span");
    star.className = "falling-star";
    star.textContent = "✦";
    star.setAttribute("aria-hidden", "true");
    star.style.left = `${5 + Math.random() * 90}%`;
    star.style.setProperty("--fall-duration", `${2.2 + Math.random() * 0.8}s`);
    star.addEventListener("animationend", () => star.remove(), { once: true });
    fallingStarLayer.appendChild(star);
}

function stopStarGame() {
    gameActive = false;
    window.clearInterval(starSpawnTimer);
    window.clearInterval(starCollisionTimer);
    starSpawnTimer = null;
    starCollisionTimer = null;
    fallingStarLayer.querySelectorAll(".falling-star").forEach((star) => star.remove());
}

function checkStarCatches() {
    const giftBounds = giftBox.getBoundingClientRect();
    for (const star of fallingStarLayer.querySelectorAll(".falling-star")) {
        const starBounds = star.getBoundingClientRect();
        const overlapsGift = starBounds.bottom >= giftBounds.top
            && starBounds.top <= giftBounds.bottom
            && starBounds.left <= giftBounds.right
            && starBounds.right >= giftBounds.left;

        if (!overlapsGift) {
            continue;
        }

        star.remove();
        starsCaught += 1;
        gameStatus.textContent = `Bintang tertangkap: ${starsCaught}/${starsToCatch}`;

        if (starsCaught === starsToCatch) {
            gameCompleted = true;
            stopStarGame();
            gameStatus.textContent = "Yeay, semua bintang tertangkap! Ada pesan kecil untukmu.";
            gameStartButton.disabled = true;
            gameStartButton.textContent = "Kado sedang dibuka...";
            giftBox.classList.add("is-open");
            const finishGiftExit = (event) => {
                if (event.target !== giftBox || event.propertyName !== "transform") {
                    return;
                }
                giftBox.removeEventListener("transitionend", finishGiftExit);
                giftBox.classList.add("is-gone");
                starGame.classList.remove("is-playing");
                starGame.hidden = true;
                gameStartButton.disabled = true;
                gameStartButton.textContent = "Permainan selesai";
                showWinCelebration();
                const celebrationDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 3000;
                window.setTimeout(() => {
                    winCelebration.hidden = true;
                    confettiLayer.replaceChildren();
                    messageUnlock.hidden = false;
                    resetUnlockSlider();
                    messageUnlock.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }, celebrationDelay);
            };
            giftBox.addEventListener("transitionend", finishGiftExit);
            requestAnimationFrame(() => giftBox.classList.add("is-leaving"));
            return;
        }
    }
}

function showWinCelebration() {
    const colors = ["#fff9c9", "#ff91a7", "#a4d8ff", "#d6b7ff"];
    confettiLayer.replaceChildren();
    for (let index = 0; index < 36; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const distance = 90 + Math.random() * 210;
        const confetti = document.createElement("span");
        confetti.className = "confetti-piece";
        confetti.style.left = `${47 + Math.random() * 6}%`;
        confetti.style.top = `${46 + Math.random() * 8}%`;
        confetti.style.setProperty("--confetti-color", colors[index % colors.length]);
        confetti.style.setProperty("--confetti-x", `${Math.cos(angle) * distance}px`);
        confetti.style.setProperty("--confetti-y", `${Math.sin(angle) * distance}px`);
        confetti.style.setProperty("--confetti-rotate", `${Math.random() * 900 - 450}deg`);
        confetti.style.setProperty("--confetti-delay", `${Math.random() * 300}ms`);
        confettiLayer.appendChild(confetti);
    }
    winCelebration.hidden = false;
}

function revealStoryLines() {
    const storyParagraphs = Array.from(friendshipMessage.querySelectorAll("p:not(.year-farewell)"));
    let delayMs = 0;
    for (let paragraphIndex = 0; paragraphIndex < storyParagraphs.length; paragraphIndex += 1) {
        const paragraph = storyParagraphs[paragraphIndex];
        const words = paragraph.textContent.split(" ");
        paragraph.replaceChildren();
        paragraph.classList.add("story-line");

        words.forEach((word, wordIndex) => {
            const wordElement = document.createElement("span");
            wordElement.className = "story-word";
            for (const character of Array.from(word)) {
                const letter = document.createElement("span");
                letter.className = "story-letter";
                letter.textContent = character;
                letter.style.setProperty("--letter-delay", `${delayMs}ms`);
                wordElement.appendChild(letter);
                delayMs += 42;
            }
            paragraph.appendChild(wordElement);
            if (wordIndex < words.length - 1) {
                paragraph.appendChild(document.createTextNode(" "));
                delayMs += 42;
            }
        });

        paragraph.style.setProperty("--line-end-delay", `${delayMs}ms`);
        if (paragraphIndex < storyParagraphs.length - 1) {
            delayMs += 2500;
        }
    }
    const yearDelay = delayMs + 500;
    yearFarewell.addEventListener("animationend", showCompletedGift);
    yearFarewell.style.setProperty("--year-delay", `${yearDelay}ms`);
    yearFarewell.style.setProperty("--line-end-delay", `${yearDelay}ms`);
}

function showCompletedGift(event) {
    if (event.target !== yearFarewell || event.animationName !== "year-farewell-appear") {
        return;
    }

    yearFarewell.removeEventListener("animationend", showCompletedGift);
    giftBox.classList.remove("is-leaving", "is-gone");
    giftBox.classList.add("story-gift");
    storyGiftDisplay.appendChild(giftBox);
    storyGiftArea.hidden = false;
    storyGiftArea.classList.remove("is-hidden");
    messageTextHidden = false;
    messageToggleButton.textContent = "Sembunyikan teks";
    messageToggleButton.setAttribute("aria-expanded", "true");
    messageToggleButton.hidden = false;
    messageToggleButton.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function resetUnlockSlider() {
    unlockProgress = 0;
    unlockTrack.setAttribute("aria-valuenow", "0");
    unlockHandle.style.left = "4px";
    unlockFill.style.width = "4px";
}

function setUnlockProgress(progress) {
    unlockProgress = Math.max(0, Math.min(100, progress));
    const travel = Math.max(0, unlockTrack.clientWidth - unlockHandle.offsetWidth - 8);
    const handleLeft = 4 + travel * (unlockProgress / 100);
    unlockHandle.style.left = `${handleLeft}px`;
    unlockFill.style.width = `${handleLeft + unlockHandle.offsetWidth / 2}px`;
    unlockTrack.setAttribute("aria-valuenow", String(Math.round(unlockProgress)));
}

function revealStory() {
    if (messageUnlock.hidden) {
        return;
    }
    messageUnlock.hidden = true;
    friendshipMessage.hidden = false;
    revealStoryLines();
    friendshipMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function updateUnlockFromPointer(event) {
    const trackBounds = unlockTrack.getBoundingClientRect();
    const travel = Math.max(1, trackBounds.width - unlockHandle.offsetWidth - 8);
    const handleLeft = event.clientX - trackBounds.left - 4 - unlockHandle.offsetWidth / 2;
    setUnlockProgress((handleLeft / travel) * 100);
}

unlockHandle.addEventListener("pointerdown", (event) => {
    unlockDragging = true;
    event.preventDefault();
    unlockHandle.setPointerCapture(event.pointerId);
});

unlockTrack.addEventListener("pointermove", (event) => {
    if (unlockDragging) {
        updateUnlockFromPointer(event);
    }
});

unlockHandle.addEventListener("pointerup", (event) => {
    if (unlockDragging) {
        updateUnlockFromPointer(event);
    }
    unlockDragging = false;
    if (unlockProgress >= 99) {
        revealStory();
    }
});

unlockHandle.addEventListener("pointercancel", () => {
    unlockDragging = false;
});

unlockTrack.addEventListener("keydown", (event) => {
    let nextProgress = unlockProgress;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
        nextProgress += 10;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
        nextProgress -= 10;
    } else if (event.key === "Home") {
        nextProgress = 0;
    } else if (event.key === "End") {
        nextProgress = 100;
    } else {
        return;
    }

    event.preventDefault();
    setUnlockProgress(nextProgress);
    if (unlockProgress === 100) {
        revealStory();
    }
});

function startStarGame() {
    if (gameCompleted) {
        return;
    }

    stopStarGame();
    starsCaught = 0;
    gameActive = true;
    starGame.hidden = false;
    starGame.classList.add("is-playing");
    giftBox.classList.remove("is-open");
    giftBox.classList.remove("is-leaving", "is-gone");
    winCelebration.hidden = true;
    confettiLayer.replaceChildren();
    messageUnlock.hidden = true;
    friendshipMessage.hidden = true;
    gameStatus.textContent = `Bintang tertangkap: 0/${starsToCatch}`;
    gameStartButton.disabled = true;
    gameStartButton.textContent = "Sedang bermain...";
    moveGiftBox(50);
    dropStar();
    starSpawnTimer = window.setInterval(dropStar, 750);
    starCollisionTimer = window.setInterval(checkStarCatches, 40);
    gameArena.focus();
}

gameStartButton.addEventListener("click", startStarGame);

function positionGiftFromPointer(event) {
    if (!gameActive) {
        return;
    }
    const arenaBounds = gameArena.getBoundingClientRect();
    moveGiftBox(((event.clientX - arenaBounds.left) / arenaBounds.width) * 100);
}

gameArena.addEventListener("pointermove", positionGiftFromPointer);
gameArena.addEventListener("pointerdown", positionGiftFromPointer);
gameArena.addEventListener("keydown", (event) => {
    if (!gameActive || !["ArrowLeft", "ArrowRight"].includes(event.key)) {
        return;
    }
    event.preventDefault();
    const currentPosition = Number.parseFloat(giftBox.style.left) || 50;
    moveGiftBox(currentPosition + (event.key === "ArrowRight" ? 8 : -8));
});

function updateTimeline() {
    const duration = audioPlayer.duration;
    const hasDuration = Number.isFinite(duration) && duration > 0;
    seekBar.disabled = !hasDuration;

    if (!hasDuration) {
        currentTimeElement.textContent = "0:00";
        seekBar.value = "0";
        seekBar.style.setProperty("--progress", "0%");
        return;
    }

    const progress = audioPlayer.currentTime / duration;
    seekBar.value = String(Math.round(progress * Number(seekBar.max)));
    seekBar.style.setProperty("--progress", `${progress * 100}%`);
    currentTimeElement.textContent = formatTime(audioPlayer.currentTime);
}

function createFirework(index) {
    const firework = document.createElement("div");
    firework.className = "firework";
    firework.style.left = `${15 + ((index * 29) % 72)}%`;
    firework.style.top = `${15 + ((index * 17) % 38)}%`;
    firework.style.animationDelay = `${index * 0.45}s`;
    fireworksElement.appendChild(firework);
}

function createSnowflake(index) {
    const snowflake = document.createElement("span");
    const drift = index % 2 === 0 ? 1 : -1;
    snowflake.className = "snowflake";
    snowflake.style.setProperty("--flake-left", `${(index * 37) % 101}%`);
    snowflake.style.setProperty("--flake-size", `${2 + (index % 3)}px`);
    snowflake.style.setProperty("--flake-duration", `${9 + (index % 11)}s`);
    snowflake.style.setProperty("--flake-delay", `${-((index * 3) % 18)}s`);
    snowflake.style.setProperty("--flake-drift", `${drift * (10 + (index % 34))}px`);
    snowfallElement.appendChild(snowflake);
}

function createShootingStar(index) {
    const shootingStar = document.createElement("span");
    shootingStar.className = "shooting-star";
    shootingStar.style.setProperty("--star-top", `${7 + ((index * 13) % 42)}%`);
    shootingStar.style.setProperty("--star-left", `${5 + ((index * 19) % 50)}%`);
    shootingStar.style.setProperty("--star-duration", `${9 + (index % 4) * 2}s`);
    shootingStar.style.setProperty("--star-delay", `${-index * 3}s`);
    shootingStarsElement.appendChild(shootingStar);
}

function updatePlaybackState() {
    const isPlaying = !audioPlayer.paused;
    musicPlayer.classList.toggle("is-playing", isPlaying);
    playButton.setAttribute("aria-pressed", String(isPlaying));
    playButton.setAttribute("aria-label", isPlaying ? "Jeda lagu" : "Putar lagu");
    playIcon.textContent = isPlaying ? "Ⅱ" : "▶";
}

seekBar.addEventListener("input", () => {
    const duration = audioPlayer.duration;
    if (Number.isFinite(duration) && duration > 0) {
        audioPlayer.currentTime = (Number(seekBar.value) / Number(seekBar.max)) * duration;
        updateTimeline();
        updateCurrentLyric();
    }
});

playButton.addEventListener("click", async () => {
    if (audioPlayer.paused) {
        try {
            await audioPlayer.play();
        } catch (error) {
            playerStatus.textContent = "Lagu tidak dapat diputar.";
            console.error("Audio playback failed:", error);
        }
    } else {
        audioPlayer.pause();
    }
});

audioPlayer.addEventListener("play", updatePlaybackState);
audioPlayer.addEventListener("pause", updatePlaybackState);
audioPlayer.addEventListener("ended", () => {
    updatePlaybackState();
    updateTimeline();
    updateCurrentLyric();
});
audioPlayer.addEventListener("loadedmetadata", () => {
    updateTimeline();
    updateCurrentLyric();
});
audioPlayer.addEventListener("durationchange", () => {
    updateTimeline();
    updateCurrentLyric();
});
audioPlayer.addEventListener("timeupdate", () => {
    updateTimeline();
    updateCurrentLyric();
});
audioPlayer.addEventListener("error", () => {
    playerStatus.textContent = "File lagu tidak dapat dimuat.";
    console.error("Audio file could not be loaded.");
    playButton.disabled = true;
    seekBar.disabled = true;
    updatePlaybackState();
});

for (let index = 0; index < 10; index += 1) {
    createFirework(index);
}

for (let index = 0; index < 36; index += 1) {
    createSnowflake(index);
}

for (let index = 0; index < 5; index += 1) {
    createShootingStar(index);
}

updateTimeline();
updateCurrentLyric();
