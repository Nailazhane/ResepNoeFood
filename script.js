
function bukaResep(provinsi) {
    const modal = document.getElementById("modalResep");
    const judul = document.getElementById("judulResep");
    const isi = document.getElementById("isiResep");

    judul.innerText = "Daftar Resep " + provinsi;
    isi.innerHTML = daftarResep[provinsi] || "<p>Resep belum tersedia.</p>"; 
    modal.style.display = "block"; 
}

function tutupResep() {
    document.getElementById("modalResep").style.display = "none"; 
}


window.onclick = function(event) {
    const modal = document.getElementById("modalResep");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

