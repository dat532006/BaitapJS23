function showSection(number, button) {
  var sections = document.querySelectorAll(".section");
  for (var i = 0; i < sections.length; i++) {
    sections[i].classList.remove("active");
  }

  var buttons = document.querySelectorAll(".menu-btn");
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("active");
  }

  document.getElementById("section" + number).classList.add("active");
  button.classList.add("active");
}

function tinhLuong() {
  var luong1Ngay = Number(document.getElementById("luong1Ngay").value);
  var soNgayLam = Number(document.getElementById("soNgayLam").value);

  if (luong1Ngay <= 0 || soNgayLam <= 0) {
    document.getElementById("ketQuaLuong").innerHTML =
      "👉 Vui lòng nhập dữ liệu hợp lệ";
    return;
  }

  var tongLuong = luong1Ngay * soNgayLam;

  document.getElementById("ketQuaLuong").innerHTML =
    "👉 Tổng lương: " +
    new Intl.NumberFormat("vi-VN").format(tongLuong) +
    " VNĐ";
}

function tinhTrungBinh() {
  var so1 = Number(document.getElementById("so1").value);
  var so2 = Number(document.getElementById("so2").value);
  var so3 = Number(document.getElementById("so3").value);
  var so4 = Number(document.getElementById("so4").value);
  var so5 = Number(document.getElementById("so5").value);

  if (
    isNaN(so1) || isNaN(so2) || isNaN(so3) ||
    isNaN(so4) || isNaN(so5)
  ) {
    document.getElementById("ketQuaTrungBinh").innerHTML =
      "👉 Vui lòng nhập đầy đủ 5 số";
    return;
  }

  var trungBinh = (so1 + so2 + so3 + so4 + so5) / 5;

  document.getElementById("ketQuaTrungBinh").innerHTML =
    "👉 Giá trị trung bình: " + trungBinh;
}

function quyDoiTien() {
  var tiGia = 23500;
  var soUSD = Number(document.getElementById("soUSD").value);

  if (soUSD <= 0) {
    document.getElementById("ketQuaQuyDoi").innerHTML =
      "👉 Vui lòng nhập số USD hợp lệ";
    return;
  }

  var soTienVND = soUSD * tiGia;

  document.getElementById("ketQuaQuyDoi").innerHTML =
    " Số tiền quy đổi: " +
    new Intl.NumberFormat("vi-VN").format(soTienVND) +
    " VNĐ";
}

function tinhHCN() {
  var chieuDai = Number(document.getElementById("chieuDai").value);
  var chieuRong = Number(document.getElementById("chieuRong").value);

  if (chieuDai <= 0 || chieuRong <= 0) {
    document.getElementById("ketQuaHCN").innerHTML =
      "👉 Vui lòng nhập chiều dài và chiều rộng hợp lệ";
    return;
  }

  var dienTich = chieuDai * chieuRong;
  var chuVi = (chieuDai + chieuRong) * 2;

  document.getElementById("ketQuaHCN").innerHTML =
    " Diện tích: " + dienTich + "<br> Chu vi: " + chuVi;
}

function tinhTong2KySo() {
  var so = Number(document.getElementById("so2ChuSo").value);

  if (so < 10 || so > 99 || !Number.isInteger(so)) {
    document.getElementById("ketQuaTong2KySo").innerHTML =
      " Vui lòng nhập số nguyên có 2 chữ số";
    return;
  }

  var hangDonVi = so % 10;
  var hangChuc = Math.floor(so / 10);
  var tong = hangChuc + hangDonVi;

  document.getElementById("ketQuaTong2KySo").innerHTML =
    " Tổng 2 ký số: " + tong;
}