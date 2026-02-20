const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    let count = 0;
    let totalClicks = 0;

    const inc = card.querySelector(".inc");
    const dec = card.querySelector(".dec");
    const counter = card.querySelector(".counter");
    const upper = card.querySelector(".upper");

    inc.addEventListener("click", () => {
        count++;
        totalClicks++;
        counter.innerText = count;
        upper.innerText = `Card clicked ${totalClicks} times`;
    });

    dec.addEventListener("click", () => {
        count--;
        totalClicks++;
        counter.innerText = count;
        upper.innerText = `Card clicked ${totalClicks} times`;
    });
});
