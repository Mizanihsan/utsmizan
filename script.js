function playVideo(id) {
  let playerBox = document.getElementById("playerBox");
  let player = document.getElementById("player");

  player.src = "https://www.youtube.com/embed/" + id + "?autoplay=1";
  playerBox.style.display = "block";
}
// ====validasi form===//
document.getElementById("formDaftar").addEventListener("submit", function(e){
  e.preventDefault();

  let valid = true;

  let nama = document.getElementById("nama").value.trim();
  let email = document.getElementById("email").value.trim();
  let hp = document.getElementById("hp").value;
  let event = document.getElementById("event").value;
  let gender = document.querySelector('input[name="gender"]:checked');

  // Reset error
  document.getElementById("errNama").innerText = "";
  document.getElementById("errEmail").innerText = "";
  document.getElementById("errHp").innerText = "";
  document.getElementById("errEvent").innerText = "";
  document.getElementById("errGender").innerText = "";

  // Validasi nama
  if(nama === ""){
    document.getElementById("errNama").innerText = "Nama wajib diisi";
    valid = false;
  }

  // Validasi email
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if(!email.match(emailPattern)){
    document.getElementById("errEmail").innerText = "Format email tidak valid";
    valid = false;
  }

  // Validasi nomor HP (harus positif)
  if(hp === "" || hp <= 0){
    document.getElementById("errHp").innerText = "Nomor harus angka positif";
    valid = false;
  }

  // Validasi event
  if(event === ""){
    document.getElementById("errEvent").innerText = "Silakan pilih event";
    valid = false;
  }

  // Validasi gender
  if(!gender){
    document.getElementById("errGender").innerText = "Pilih salah satu gender";
    valid = false;
  }

  // Jika valid
  if(valid){
    alert("Pendaftaran berhasil!");
    document.getElementById("formDaftar").reset();
  }
});


// ======================
// DATA DINAMIS (DOM)
// ======================
let dataEvent = [
  "Konser Musik",
  "Workshop Coding",
  "Festival Kuliner",
  "Pameran Seni"
];

// Tampilkan data
function tampilkan(){
  let list = document.getElementById("listEvent");
  list.innerHTML = "";

  dataEvent.forEach((item, index)=>{
    let li = document.createElement("li");

    li.innerHTML = `
      ${item} 
      <button onclick="hapusItem(${index})">Hapus</button>
    `;

    list.appendChild(li);
  });
}

// Tambah item
function tambahItem(){
  let input = document.getElementById("newItem");
  let value = input.value.trim();

  if(value !== ""){
    dataEvent.push(value);
    input.value = "";
    tampilkan();
  } else {
    alert("Input tidak boleh kosong!");
  }
}

// Hapus item
function hapusItem(index){
  dataEvent.splice(index, 1);
  tampilkan();
}

// Panggil pertama kali
tampilkan();