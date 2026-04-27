let anggota = JSON.parse(localStorage.getItem("anggota")) || [];

// FORM
const form = document.getElementById("formAnggota");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let nama = document.getElementById("nama").value;
        let email = document.getElementById("email").value;
        let minat = document.getElementById("minat").value;

        if (nama === "" || email === "") {
            alert("Data tidak boleh kosong!");
            return;
        }

        anggota.push({ nama, email, minat });
        localStorage.setItem("anggota", JSON.stringify(anggota));

        alert("Data berhasil disimpan!");
        form.reset();
    });
}

// TABEL
const table = document.getElementById("dataTable");

if (table) {
    tampilkanData();
}

function tampilkanData() {
    table.innerHTML = "";

    anggota.forEach((item, index) => {
        table.innerHTML += `
        <tr>
            <td>${item.nama}</td>
            <td>${item.email}</td>
            <td>${item.minat}</td>
            <td>
                <button onclick="hapusData(${index})">Hapus</button>
            </td>
        </tr>`;
    });
}

// HAPUS
function hapusData(index) {
    if (confirm("Yakin mau hapus data ini?")) {
        anggota.splice(index, 1);
        localStorage.setItem("anggota", JSON.stringify(anggota));
        tampilkanData();
    }
}