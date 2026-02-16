const input = document.getElementById("nameInput");
    const btn = document.getElementById("addBtn");
    const container = document.getElementById("cardContainer");

    function addCard() {
      if (input.value.trim() === "") return;
container.innerHTML += `
  <div class="bg-white w-60 h-60 flex items-center justify-center 
              rounded-xl shadow text-3xl font-medium text-center">
    ${input.value}
  </div>
`;

input.value = "";

    }

    btn.addEventListener("click", addCard);
     input.addEventListener("keydown", (e) => { 

      if (e.key === "Enter") { 

        addCard(); 

      } 

    });
  