const inputGram = document.getElementById("emas-gram");
const tombol = document.getElementById("hitung");
const hasil = document.getElementById("hasil");
const historyList = document.getElementById("history-perhitungan");
const hargaEmasRupiah = 1100000;

function muatHistory() {
    let history = localStorage.getItem("zakatHistory");
    if (history === null) {
        history = [];
    } else {
        history = JSON.parse(history);
    }

    historyList.innerHTML = "";
    for (let i = 0; i < history.length; i++) {
        const li = document.createElement("li");
        li.textContent = history[i];
        historyList.appendChild(li);
    }
}

function simpanHistory(text) {
    let history = localStorage.getItem("zakatHistory");
    if (history === null) {
        history = [];
    } else {
        history = JSON.parse(history);
    }

    history.unshift(text);
    if (history.length > 10) {
        history.pop();
    }

    localStorage.setItem("zakatHistory", JSON.stringify(history));
    muatHistory();
}

tombol.addEventListener("click", function () {
    const emas = parseFloat(inputGram.value);
    const nisab = 85;

    if (inputGram.value === "") {
        alert("Masukkan jumlah emas yang benar!");
        return;
    }

    if (emas < nisab) {
        hasil.textContent = "BELUM WAJIB ZAKAT";
        simpanHistory("Emas " + emas + " gram — BELUM WAJIB ZAKAT");
    } else {
        const zakat = emas * 0.025;
        const rupiah = zakat * hargaEmasRupiah;

        hasil.textContent =
            "Emas: " + emas + 
            " gram — Zakat: " + zakat + 
            " gram " + rupiah + " rupiah";
        
        simpanHistory("Emas " + emas + " gram — Zakat: " + zakat + " gram  " + rupiah + "Rp");
    }

    inputGram.value = "";
});

muatHistory();







