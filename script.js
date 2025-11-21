// ---------- CONFETTI ----------
function startConfetti() {
    const container = document.createElement("div");
    container.classList.add("confetti-container");
    document.body.appendChild(container);

    for (let i = 0; i < 120; i++) {
        const piece = document.createElement("div");
        piece.classList.add("confetti");
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor = getRandomColor();
        piece.style.animationDelay = Math.random() + "s";
        container.appendChild(piece);
    }

    setTimeout(() => container.remove(), 3000);
}

function getRandomColor() {
    const colors = ["#ff4d6d", "#ff85a1", "#ffd6e0", "#ff9e00", "#ff5e57"];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ---------- CODE VALIDATION ----------
function checkCode(pageNo) {

    let userCode = document.getElementById("codeInput").value.trim();

    let correctCode = "";
    if (pageNo === 1) correctCode = "143";
    if (pageNo === 2) correctCode = "420";
    if (pageNo === 3) correctCode = "555";
    if (pageNo === 4) correctCode = "999";

    if (userCode === correctCode) {
        startConfetti();

        setTimeout(() => {
            if (pageNo === 4) {
                window.location.href = "complete 4.html";  
            } else {
                window.location.href = `complete${pageNo}.html`;
            }
        }, 1500);

    } else {
        alert("❌ Wrong code! Try again.");
    }
}