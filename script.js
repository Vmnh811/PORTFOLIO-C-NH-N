// 1. Dữ liệu chi tiết 3 dự án
let duLieuDuAn = {
  "1": {
    ten: "Website Portfolio Cá Nhân",
    baiToan: "Xây dựng trang web giới thiệu năng lực cá nhân và sản phẩm học tập trên một trang cuộn dọc.",
    chucNang: "Điều hướng mượt, chuyển giao diện Sáng/Tối lưu localStorage, lọc dự án, xem chi tiết và kiểm tra biểu mẫu.",
    dongGop: "Tự viết toàn bộ mã nguồn HTML5, CSS3 và JavaScript thuần.",
    khoKhan: "Xử lý menu thu gọn trên điện thoại 390px và căn chỉnh thanh điều hướng không che tiêu đề.",
    ketQua: "Hoàn thiện 100% yêu cầu học phần, nắm vững Flexbox, Grid và DOM."
  },
  "2": {
    ten: "Nghiên cứu mô hình tương tác người–AI trong nhận diện lừa đảo trực tuyến",
    baiToan: "Người dùng dễ mắc bẫy lừa đảo trực tuyến (Phishing) do thiếu công cụ cảnh báo trực quan, trong khi hệ thống AI thuần túy đôi khi cảnh báo sai hoặc thiếu giải thích dễ hiểu.",
    chucNang: "Phân tích nội dung/đường dẫn nghi ngờ, đưa ra mức độ rủi ro kèm giải thích trực quan để hỗ trợ người dùng ra quyết định an toàn.",
    dongGop: "Tham gia tổng hợp mẫu kịch bản lừa đảo phổ biến, thiết kế luồng tương tác cảnh báo và đánh giá trải nghiệm người dùng.",
    khoKhan: "Cân bằng giữa độ chính xác của mô hình AI và cách hiển thị cảnh báo ngắn gọn để người dùng không chủ quan bỏ qua.",
    ketQua: "Hoàn thiện báo cáo nghiên cứu khoa học cấp trường, nắm vững tư duy thiết kế giao diện cảnh báo an toàn lấy người dùng làm trung tâm."
  },
  "3": {
    ten: "Hệ thống Cơ sở dữ liệu Quản lý Thư viện",
    baiToan: "Quản lý danh mục sách, độc giả và phiếu mượn trả thủ công dễ gây sai sót tồn kho và trễ hạn.",
    chucNang: "Lưu trữ thông tin sách, kiểm tra điều kiện mượn sách tự động bằng thủ tục SQL và thống kê sách đang mượn.",
    dongGop: "Thiết kế sơ đồ thực thể liên kết (ERD), chuẩn hóa bảng và viết các thủ tục (Stored Procedure) trên SQL Server.",
    khoKhan: "Xử lý ràng buộc toàn vẹn dữ liệu khi cập nhật đồng thời trạng thái mượn và trả sách.",
    ketQua: "Hoàn thành đồ án học phần Cơ sở dữ liệu, thành thạo truy vấn SQL và quản lý phiên bản mã nguồn."
  }
};

// 2. Hàm chuyển chế độ Sáng / Tối
function xuLySangToi() {
  let nutSangToi = document.getElementById("nut-sang-toi");

  if (localStorage.getItem("cheDo") === "toi") {
    document.body.classList.add("toi");
  }

  nutSangToi.addEventListener("click", function () {
    document.body.classList.toggle("toi");
    if (document.body.classList.contains("toi")) {
      localStorage.setItem("cheDo", "toi");
    } else {
      localStorage.setItem("cheDo", "sang");
    }
  });
}

// 3. Hàm bật / tắt Menu trên điện thoại
function xuLyMenu() {
  let nutMenu = document.getElementById("nut-menu");
  let menu = document.getElementById("menu");

  nutMenu.addEventListener("click", function () {
    menu.classList.toggle("mo");
  });
}

// 4. Hàm lọc dự án theo nhóm
function xuLyLocDuAn() {
  let cacNutLoc = document.querySelectorAll("#bo-loc button");
  let cacTheDuAn = document.querySelectorAll("#du-an article");

  for (let i = 0; i < cacNutLoc.length; i++) {
    cacNutLoc[i].addEventListener("click", function () {
      for (let j = 0; j < cacNutLoc.length; j++) {
        cacNutLoc[j].classList.remove("nut-chinh");
      }
      this.classList.add("nut-chinh");

      let nhomChon = this.getAttribute("data-nhom");
      for (let k = 0; k < cacTheDuAn.length; k++) {
        let nhomThe = cacTheDuAn[k].getAttribute("data-nhom");
        if (nhomChon === "tat-ca" || nhomThe === nhomChon) {
          cacTheDuAn[k].style.display = "flex";
        } else {
          cacTheDuAn[k].style.display = "none";
        }
      }
    });
  }
}
// 5. Hàm mở và đóng hộp thoại chi tiết dự án
function xuLyHopThoai() {
  let hopThoai = document.getElementById("hop-thoai");
  let nutDong = document.getElementById("nut-dong-hop-thoai");
  let cacNutChiTiet = document.querySelectorAll("#du-an article button");

  for (let i = 0; i < cacNutChiTiet.length; i++) {
    cacNutChiTiet[i].addEventListener("click", function () {
      let id = this.getAttribute("data-id");
      let duAn = duLieuDuAn[id];

      document.getElementById("ct-ten").textContent = duAn.ten;
      document.getElementById("ct-bai-toan").textContent = duAn.baiToan;
      document.getElementById("ct-chuc-nang").textContent = duAn.chucNang;
      document.getElementById("ct-dong-gop").textContent = duAn.dongGop;
      document.getElementById("ct-kho-khan").textContent = duAn.khoKhan;
      document.getElementById("ct-ket-qua").textContent = duAn.ketQua;

      hopThoai.classList.add("hien");
    });
  }

  nutDong.addEventListener("click", function () {
    hopThoai.classList.remove("hien");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      hopThoai.classList.remove("hien");
    }
  });
}

// 6. Hàm kiểm tra biểu mẫu Liên hệ
function xuLyFormLienHe() {
  let form = document.getElementById("form-lien-he");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let hoTen = document.getElementById("ho-ten").value.trim();
    let email = document.getElementById("email").value.trim();
    let chuDe = document.getElementById("chu-de").value.trim();
    let noiDung = document.getElementById("noi-dung").value.trim();

    let loiTen = document.getElementById("loi-ten");
    let loiEmail = document.getElementById("loi-email");
    let loiChuDe = document.getElementById("loi-chu-de");
    let loiNoiDung = document.getElementById("loi-noi-dung");
    let thongBao = document.getElementById("thong-bao-form");

    loiTen.textContent = "";
    loiEmail.textContent = "";
    loiChuDe.textContent = "";
    loiNoiDung.textContent = "";
    thongBao.textContent = "";

    let hopLe = true;

    if (hoTen === "") {
      loiTen.textContent = "Vui lòng nhập họ và tên (không chỉ chứa khoảng trắng).";
      hopLe = false;
    }

    if (email === "" || !email.includes("@") || !email.includes(".")) {
      loiEmail.textContent = "Vui lòng nhập địa chỉ email đúng định dạng.";
      hopLe = false;
    }

    if (chuDe.length < 5) {
      loiChuDe.textContent = "Chủ đề phải có ít nhất 5 ký tự.";
      hopLe = false;
    }

    if (noiDung.length < 20) {
      loiNoiDung.textContent = "Nội dung phải có ít nhất 20 ký tự.";
      hopLe = false;
    }

    if (hopLe) {
      thongBao.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
      form.reset();
    }
  });
}

// 7. Hàm xử lý nút Về đầu trang bằng JavaScript
function xuLyLenDauTrang() {
  let nutLenDau = document.getElementById("nut-len-dau");

  nutLenDau.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Kích hoạt toàn bộ 6 chức năng JavaScript
xuLySangToi();
xuLyMenu();
xuLyLocDuAn();
xuLyHopThoai();
xuLyFormLienHe();
xuLyLenDauTrang();
