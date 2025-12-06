

function renderCell () {
    const div = document.createElement ("div");
    div.className = "number";
    return div;
}

const container = document.querySelector(".code");
const Size = 4;

for (let i = 0; i < Size; i++) {
    const numberCell = renderCell();
    container.appendChild(numberCell);
}


function refreshBtn () {
    const cells = document.querySelectorAll(".number");

    cells.forEach(cell => {
        const randomIndex = Math.floor(Math.random() * 10);
        cell.textContent = randomIndex;
    });
}
