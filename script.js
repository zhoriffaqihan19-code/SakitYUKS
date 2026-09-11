// ================= USER =================

let activeUser = {
    nama: "",
    kelas: ""
};

const STORAGE_KEY = "uksRegistrasiData";

function loadRegistrations() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (error) {
            localStorage.removeItem(STORAGE_KEY);
        }
    }

    const initialData = [
        {
            id: 1,
            tgl: "05 Agt 2026",
            nama: "Budi Santoso",
            kelas: "X TKJ 1",
            keluhan: "Pusing, Demam",
            status: "Istirahat"
        },
        {
            id: 2,
            tgl: "05 Agt 2026",
            nama: "Siti Aminah",
            kelas: "XI RPL 2",
            keluhan: "Sakit Perut (Maag)",
            status: "Selesai"
        },
        {
            id: 3,
            tgl: "04 Agt 2026",
            nama: "Agus Pratama",
            kelas: "XII DKV",
            keluhan: "Luka Ringan Jatuh",
            status: "Selesai"
        },
        {
            id: 4,
            tgl: "04 Agt 2026",
            nama: "Diana Putri",
            kelas: "X TKJ 2",
            keluhan: "Asma Kambuh",
            status: "Izin Pulang"
        },
        {
            id: 5,
            tgl: "03 Agt 2026",
            nama: "Fajar Hidayat",
            kelas: "XI TKRO",
            keluhan: "Mual, Muntah",
            status: "Izin Pulang"
        },
        {
            id: 6,
            tgl: "03 Agt 2026",
            nama: "Nadia Salsabila",
            kelas: "X RPL 1",
            keluhan: "Kram Perut",
            status: "Istirahat"
        }
    ];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));

    return initialData;
}

function saveRegistrations(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function updateVisitCounter() {
    const counter = document.getElementById("total-kunjungan");
    counter.innerHTML = `${rawData.length} <span>Siswa</span>`;
}

function getCurrentDateString() {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, "0");
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"];
    const month = monthNames[now.getMonth()];
    const year = now.getFullYear();
    return `${day} ${month} ${year}`;
}

function addRegistration(entry) {
    rawData.unshift(entry);
    saveRegistrations(rawData);
    filterTable();
    updateVisitCounter();
}


// ================= SWEETALERT =================

const swalCustom = Swal.mixin({
    customClass: {
        popup: "rounded-2xl",
        confirmButton:
            "bg-blue-600 text-white px-5 py-2 mx-2 rounded-lg font-semibold",
        cancelButton:
            "bg-gray-100 text-gray-700 px-5 py-2 mx-2 rounded-lg font-semibold"
    },
    buttonsStyling: false
});


// ================= LOGIN =================

document
    .getElementById("login-form")
    .addEventListener("submit", handleLogin);


function handleLogin(event) {

    event.preventDefault();

    const nama =
        document
            .getElementById("login-nama")
            .value
            .trim();

    const kelas =
        document
            .getElementById("login-kelas")
            .value
            .trim();

    if (!nama || !kelas) {

        Swal.fire({
            icon: "error",
            title: "Data Tidak Lengkap",
            text: "Nama dan kelas wajib diisi."
        });

        return;
    }

    activeUser.nama = nama;
    activeUser.kelas = kelas;

    document.getElementById("nav-user-name").textContent =
        nama;

    document.getElementById("nav-user-class").textContent =
        kelas;

    document.getElementById("card-nama-display").textContent =
        nama;

    document
        .getElementById("login-view")
        .classList.add("hidden");

    document
        .getElementById("main-app")
        .classList.remove("hidden");
}


// ================= LOGOUT =================

function handleLogout() {

    Swal.fire({
        title: "Yakin ingin keluar?",
        text: "Anda harus memasukkan nama dan kelas lagi.",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#EF4444",
        cancelButtonColor: "#9CA3AF",
        confirmButtonText: "Ya, Keluar",
        cancelButtonText: "Batal"
    }).then((result) => {

        if (!result.isConfirmed) return;

        document
            .getElementById("main-app")
            .classList.add("hidden");

        document
            .getElementById("login-view")
            .classList.remove("hidden");

        document.getElementById("login-nama").value = "";
        document.getElementById("login-kelas").value = "";

        activeUser.nama = "";
        activeUser.kelas = "";

        document.getElementById("nav-user-name").textContent =
            "Siswa";

        document.getElementById("nav-user-class").textContent =
            "Kelas";

        document.getElementById("card-nama-display").textContent =
            "Silakan login";
    });
}


// ================= DATA =================

let rawData = loadRegistrations();


// ================= STATUS =================

function getStatusBadge(status) {

    if (status === "Istirahat") {

        return `
            <span class="status status-istirahat">
                ${status}
            </span>
        `;

    }

    if (status === "Selesai") {

        return `
            <span class="status status-selesai">
                ${status}
            </span>
        `;

    }

    if (status === "Izin Pulang") {

        return `
            <span class="status status-pulang">
                ${status}
            </span>
        `;

    }

    return status;
}


// ================= TABLE =================

function renderTable(data) {

    const tbody =
        document.getElementById("tableBody");

    const emptyState =
        document.getElementById("emptyState");

    tbody.innerHTML = "";

    if (data.length === 0) {

        emptyState.classList.remove("hidden");

        return;
    }

    emptyState.classList.add("hidden");

    data.forEach(row => {

        const tr =
            document.createElement("tr");

        tr.innerHTML = `

            <td>${row.tgl}</td>

            <td>
                <strong>${row.nama}</strong>
            </td>

            <td>${row.kelas}</td>

            <td>${row.keluhan}</td>

            <td>
                ${getStatusBadge(row.status)}
            </td>

        `;

        tbody.appendChild(tr);

    });
}


// Render pertama
renderTable(rawData);
updateVisitCounter();


// ================= FILTER =================

document
    .getElementById("searchInput")
    .addEventListener("input", filterTable);

document
    .getElementById("statusFilter")
    .addEventListener("change", filterTable);


function filterTable() {

    const searchTerm =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase()
            .trim();

    const status =
        document
            .getElementById("statusFilter")
            .value;

    const filteredData =
        rawData.filter(item => {

            const searchMatch =

                item.nama
                    .toLowerCase()
                    .includes(searchTerm)

                ||

                item.kelas
                    .toLowerCase()
                    .includes(searchTerm)

                ||

                item.keluhan
                    .toLowerCase()
                    .includes(searchTerm);


            const statusMatch =
                status === "all" ||
                item.status === status;


            return searchMatch && statusMatch;

        });


    renderTable(filteredData);
}


// ================= DOWNLOAD CSV =================

function downloadCSV() {

    const searchTerm =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase()
            .trim();

    const status =
        document
            .getElementById("statusFilter")
            .value;


    const data =
        rawData.filter(item => {

            const searchMatch =

                item.nama
                    .toLowerCase()
                    .includes(searchTerm)

                ||

                item.kelas
                    .toLowerCase()
                    .includes(searchTerm)

                ||

                item.keluhan
                    .toLowerCase()
                    .includes(searchTerm);


            const statusMatch =
                status === "all" ||
                item.status === status;


            return searchMatch && statusMatch;

        });


    if (data.length === 0) {

        Swal.fire({
            icon: "warning",
            title: "Data Kosong",
            text: "Tidak ada data untuk didownload."
        });

        return;
    }


    let csv =
        "Tanggal,Nama Siswa,Kelas,Keluhan,Status\n";


    data.forEach(row => {

        csv +=
            `"${row.tgl}","${row.nama}","${row.kelas}","${row.keluhan}","${row.status}"\n`;

    });


    const blob =
        new Blob(
            [csv],
            {
                type: "text/csv;charset=utf-8;"
            }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "Data_Kunjungan_UKS_SMKN12.csv";


    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);


    swalCustom.fire({

        title: "Berhasil!",

        text: "Data CSV berhasil diunduh.",

        icon: "success",

        timer: 1500,

        showConfirmButton: false

    });

}


// ================= EMERGENCY =================

function emergency() {

    if (!activeUser.nama) {

        Swal.fire({
            icon: "warning",
            title: "Belum Login",
            text: "Silakan login terlebih dahulu."
        });

        return;
    }


    swalCustom.fire({

        title: "Laporan Darurat Dikirim!",

        text:
            `${activeUser.nama} (${activeUser.kelas}), harap tenang. Petugas UKS segera memproses permintaan Anda.`,

        icon: "warning",

        confirmButtonText: "Mengerti"

    });

}


// ================= FORM LAYANAN =================

function formLayanan(namaLayanan) {

    if (!activeUser.nama) {

        Swal.fire({
            icon: "warning",
            title: "Belum Login",
            text: "Silakan login terlebih dahulu."
        });

        return;
    }


    swalCustom.fire({

        title: `Form ${namaLayanan}`,

        html: `

            <div style="text-align:left">

                <label>
                    Nama Lengkap
                </label>

                <input
                    style="
                        width:100%;
                        padding:10px;
                        margin:5px 0 12px;
                        border:1px solid #ddd;
                        border-radius:8px;
                        background:#f3f4f6;
                    "
                    value="${activeUser.nama}"
                    readonly
                >

                <label>
                    Kelas
                </label>

                <input
                    style="
                        width:100%;
                        padding:10px;
                        margin:5px 0 12px;
                        border:1px solid #ddd;
                        border-radius:8px;
                        background:#f3f4f6;
                    "
                    value="${activeUser.kelas}"
                    readonly
                >

                <label>
                    Keluhan / Keterangan *
                </label>

                <textarea
                    id="swal-keluhan"
                    rows="4"
                    placeholder="Tuliskan keluhan atau keterangan..."
                    style="
                        width:100%;
                        padding:10px;
                        margin-top:5px;
                        border:1px solid #ddd;
                        border-radius:8px;
                        resize:none;
                        outline:none;
                    "
                ></textarea>

            </div>

        `,

        showCancelButton: true,

        confirmButtonText:
            "Kirim Data",

        cancelButtonText:
            "Batal",

        preConfirm: () => {

            const keluhan =
                document
                    .getElementById("swal-keluhan")
                    .value
                    .trim();


            if (!keluhan) {

                Swal.showValidationMessage(
                    "Keluhan / Keterangan wajib diisi!"
                );

                return false;
            }


            return {
                keluhan: keluhan
            };

        }

    }).then(result => {

        if (!result.isConfirmed) return;


        swalCustom.fire({

            title: "Terkirim!",

            text:
                "Data layanan Anda berhasil diproses petugas.",

            icon: "success"

        });

        if (namaLayanan === "Pendaftaran Masuk UKS") {
            addRegistration({
                id: Date.now(),
                tgl: getCurrentDateString(),
                nama: activeUser.nama,
                kelas: activeUser.kelas,
                keluhan: result.value.keluhan,
                status: "Istirahat"
            });
        }

    });

}


// ================= STOK =================

function stok() {

    swalCustom.fire({

        title: "Informasi Stok Obat",

        html: `

            <div style="text-align:left">

                <div class="stock-popup-item">
                    <span>
                        <i class="fa-solid fa-pills"></i>
                        Paracetamol
                    </span>
                    <b>75 Strip</b>
                </div>

                <div class="stock-popup-item">
                    <span>
                        <i class="fa-solid fa-pills"></i>
                        Antasida
                    </span>
                    <b>20 Strip</b>
                </div>

                <div class="stock-popup-item">
                    <span>
                        <i class="fa-solid fa-pills"></i>
                        Amoxsilin
                    </span>
                    <b>50 Strip</b>
                </div>

                <div class="stock-popup-item">
                    <span>
                        <i class="fa-solid fa-pills"></i>
                        Oralit
                    </span>
                    <b>30 Sachet</b>
                </div>

                <div class="stock-popup-item">
                    <span>
                        <i class="fa-solid fa-bandage"></i>
                        Plester Luka
                    </span>
                    <b>100 Pcs</b>
                </div>

            </div>

        `,

        icon: "info",

        confirmButtonText: "Tutup"

    });

}