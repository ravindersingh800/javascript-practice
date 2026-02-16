let a = document.getElementById("div1");
let b = document.getElementById("div2");
let swap = document.querySelector(".btn");

swap.addEventListener("click", () => {
    let temp = a.innerText;
    a.innerText = b.innerText;
    b.innerText = temp;
});
