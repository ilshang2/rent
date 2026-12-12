// 多語言：介面文字與物件內容的翻譯。中文內容以 data.js 為準，這裡放英文、印尼文、越南文。
// 改 data.js 的中文時，記得同步改這裡對應的翻譯。
window.I18N = {
  langs: [["zh", "中文"], ["en", "English"], ["id", "Indonesia"], ["vi", "Tiếng Việt"]],
  htmlLang: { zh: "zh-Hant", en: "en", id: "id", vi: "vi" },
  // 表單送到屋主 Telegram 時，標示房客是從哪個語言頁面送出
  langNameZh: { en: "英文", id: "印尼文", vi: "越南文" },

  ui: {
    zh: {
      jumpBook: "預約看房", ctaBook: "預約看這間", emptyPhotos: "📷 照片整理中，很快補上",
      bookTitle: "預約看房", bookHint: "留下電話和方便的時間，送出後屋主會盡快打電話跟您確認。",
      lWhat: "想看哪一間", optBoth: "兩間都想看", lDate: "日期", lTime: "時間", choose: "請選擇",
      lName: "您的稱呼", phName: "例如：王小姐", lPhone: "聯絡電話", phPhone: "例如：0912-345-678",
      lNote: "想說的話（選填）", phNote: "例如：想開早餐店、預計幾個人住",
      submit: "送出預約", sending: "送出中…", okTitle: "已送出，謝謝您！",
      okHint: "屋主收到後會盡快打電話給您。如果一天內沒接到電話，歡迎直接來電。",
      alsoContact: "也可以直接聯絡", missing: "請填寫：", sep: "、", fName: "稱呼", fPhone: "聯絡電話",
      badPhone: "電話號碼好像不完整", failed: "送出失敗，請再試一次或直接來電。",
      times: ["都可以，請屋主安排", "上午（9–12 點）", "下午（12–17 點）", "傍晚（17–19 點）"],
      footer: "照片為實際現況拍攝", disclaimer: "", arc: "",
      photo: "照片", zoom: "放大第 {n} 張", close: "關閉", prev: "上一張", next: "下一張"
    },
    en: {
      jumpBook: "Book a viewing", ctaBook: "Book this one", emptyPhotos: "📷 Photos coming soon",
      bookTitle: "Book a viewing", bookHint: "Leave your phone number and a convenient time. The owner will call you to confirm.",
      lWhat: "Which property", optBoth: "Both", lDate: "Date", lTime: "Time", choose: "Please choose",
      lName: "Your name", phName: "e.g. Maria", lPhone: "Phone number", phPhone: "e.g. 0912-345-678",
      lNote: "Message (optional)", phNote: "e.g. what you plan to use it for, how many people will live there",
      submit: "Send request", sending: "Sending…", okTitle: "Sent. Thank you!",
      okHint: "The owner will call you soon. If you don't hear back within a day, feel free to call directly.",
      alsoContact: "You can also contact", missing: "Please fill in: ", sep: ", ", fName: "Name", fPhone: "Phone",
      badPhone: "The phone number looks incomplete.", failed: "Could not send. Please try again or call directly.",
      times: ["Any time – owner can arrange", "Morning (9–12)", "Afternoon (12–17)", "Evening (17–19)"],
      footer: "Photos show the actual current condition",
      disclaimer: "This translation is for reference only. The Chinese version prevails.",
      arc: "Please bring your Resident Certificate (ARC) to the viewing.",
      photo: "Photo", zoom: "Enlarge photo {n}", close: "Close", prev: "Previous", next: "Next"
    },
    id: {
      jumpBook: "Buat janji", ctaBook: "Pesan yang ini", emptyPhotos: "📷 Foto segera tersedia",
      bookTitle: "Buat janji kunjungan", bookHint: "Tinggalkan nomor telepon dan waktu yang nyaman. Pemilik akan menelepon Anda untuk konfirmasi.",
      lWhat: "Properti yang ingin dilihat", optBoth: "Keduanya", lDate: "Tanggal", lTime: "Waktu", choose: "Pilih",
      lName: "Nama Anda", phName: "contoh: Siti", lPhone: "Nomor telepon", phPhone: "contoh: 0912-345-678",
      lNote: "Pesan (opsional)", phNote: "contoh: rencana penggunaan, berapa orang yang akan tinggal",
      submit: "Kirim", sending: "Mengirim…", okTitle: "Terkirim. Terima kasih!",
      okHint: "Pemilik akan segera menelepon Anda. Jika dalam satu hari belum ada telepon, silakan hubungi langsung.",
      alsoContact: "Anda juga bisa menghubungi", missing: "Mohon isi: ", sep: ", ", fName: "Nama", fPhone: "Nomor telepon",
      badPhone: "Nomor telepon sepertinya belum lengkap.", failed: "Gagal mengirim. Silakan coba lagi atau telepon langsung.",
      times: ["Kapan saja – diatur pemilik", "Pagi (9–12)", "Siang (12–17)", "Sore (17–19)"],
      footer: "Foto adalah kondisi asli saat ini",
      disclaimer: "Terjemahan ini hanya sebagai referensi. Versi bahasa Mandarin yang berlaku.",
      arc: "Mohon bawa Kartu Izin Tinggal (ARC) saat kunjungan.",
      photo: "Foto", zoom: "Perbesar foto {n}", close: "Tutup", prev: "Sebelumnya", next: "Berikutnya"
    },
    vi: {
      jumpBook: "Đặt lịch xem", ctaBook: "Đặt lịch xem căn này", emptyPhotos: "📷 Ảnh sẽ sớm cập nhật",
      bookTitle: "Đặt lịch xem nhà", bookHint: "Để lại số điện thoại và thời gian thuận tiện, chủ nhà sẽ gọi lại để xác nhận.",
      lWhat: "Muốn xem căn nào", optBoth: "Cả hai", lDate: "Ngày", lTime: "Giờ", choose: "Chọn",
      lName: "Tên của bạn", phName: "ví dụ: Lan", lPhone: "Số điện thoại", phPhone: "ví dụ: 0912-345-678",
      lNote: "Lời nhắn (không bắt buộc)", phNote: "ví dụ: mục đích sử dụng, số người sẽ ở",
      submit: "Gửi yêu cầu", sending: "Đang gửi…", okTitle: "Đã gửi. Cảm ơn bạn!",
      okHint: "Chủ nhà sẽ sớm gọi cho bạn. Nếu sau một ngày chưa nhận được cuộc gọi, vui lòng gọi trực tiếp.",
      alsoContact: "Bạn cũng có thể liên hệ", missing: "Vui lòng điền: ", sep: ", ", fName: "Tên", fPhone: "Số điện thoại",
      badPhone: "Số điện thoại có vẻ chưa đầy đủ.", failed: "Gửi không thành công. Vui lòng thử lại hoặc gọi trực tiếp.",
      times: ["Lúc nào cũng được – chủ nhà sắp xếp", "Buổi sáng (9–12 giờ)", "Buổi chiều (12–17 giờ)", "Chiều tối (17–19 giờ)"],
      footer: "Ảnh chụp hiện trạng thực tế",
      disclaimer: "Bản dịch chỉ để tham khảo. Bản tiếng Trung là bản chính thức.",
      arc: "Vui lòng mang theo Thẻ cư trú (ARC) khi đến xem nhà.",
      photo: "Ảnh", zoom: "Phóng to ảnh {n}", close: "Đóng", prev: "Trước", next: "Tiếp"
    }
  },

  content: {
    en: {
      title: "Shop & Garage for Rent",
      area: "The full address will be given when you book a viewing",
      bookingNote: "Please look through the photos and details first. If you're interested, fill in the booking form at the bottom and the owner will call you.",
      owner: "Owner: Mr. Shang",
      listings: {
        shop: {
          name: "Shop house (entire building)", tag: "Whole building",
          summary: "Whole building for rent: 1F can be a shop, with a kitchen at the back; 2F has three small rooms for living; one bathroom on each of 1F and 2F; a small space on 3F for drying laundry.",
          facts: [
            ["Rent", "NT$10,000 / month (negotiable for long-term lease)"],
            ["Pay a full year upfront", "NT$100,000 (2 months free, save NT$20,000)"],
            ["Deposit", "NT$20,000"],
            ["1F", "Shop space, kitchen at the back, 1 bathroom"],
            ["2F", "3 small bedrooms, 1 bathroom"],
            ["3F", "Small stairwell area, can be used for drying laundry"],
            ["Appliances included", "Washing machine, water heater, etc. (provided by owner)"],
            ["Suitable for", "Shop + living space"],
            ["Minimum lease", "6 months"]
          ],
          notes: [
            "Note: the shared wall between 2F and 3F leaks during typhoons or heavy rain. Please consider this carefully. If you carry out a permanent repair, the cost can be discussed with the owner as a rent deduction.",
            "Please buy your own furniture and other appliances. The cost can be discussed with the owner as a rent deduction."
          ]
        },
        garage: {
          name: "Garage (across the street)", tag: "Garage",
          summary: "Brick garage directly across from the shop, about 9.2 m deep and 3.3 m wide (approx. 30 m²). Good for parking or storage.",
          facts: [
            ["Rent", "NT$2,000 / month"],
            ["Pay a full year upfront", "NT$20,000 (save NT$4,000)"],
            ["Deposit", "NT$6,000"],
            ["Inside size", "approx. 920 cm deep × 330 cm wide"],
            ["Door", "Roller shutter, approx. 295 cm wide × 190 cm high"],
            ["Vehicles", "Cars and SUVs (height under 190 cm)"],
            ["Electricity", "Breaker box and outlets by the door"],
            ["Minimum lease", "6 months"]
          ],
          notes: ["The inside has been cleared out (photos taken December 2026) and is ready to use."]
        }
      },
      captions: {
        "photos/shop/01.jpg": "1F shop, looking in",
        "photos/shop/02.jpg": "1F shop, looking out to the aluminum doors",
        "photos/shop/03.jpg": "Covered walkway in front of the shop",
        "photos/shop/04.jpg": "Other side of the walkway",
        "photos/shop/05.jpg": "Back of 1F, small room under the stairs",
        "photos/shop/06.jpg": "Small room under the stairs",
        "photos/shop/07.jpg": "Kitchen at the back",
        "photos/shop/08.jpg": "Laundry area and electric water heater next to the kitchen",
        "photos/shop/09.jpg": "Hallway to the bathroom",
        "photos/shop/10.jpg": "Bathroom (bathtub, toilet)",
        "photos/shop/11.jpg": "Second bathroom (bathtub, toilet, sink)",
        "photos/shop/12.jpg": "2F room",
        "photos/shop/13.jpg": "2F room (with shelves)",
        "photos/shop/14.jpg": "2F room (large window)",
        "photos/shop/15.jpg": "2F room, another angle",
        "photos/shop/16.jpg": "Stairs to 3F (3F is for drying laundry)",
        "photos/garage/05.jpg": "Garage door (roller shutter)",
        "photos/garage/06.jpg": "Shutter open, inside cleared out",
        "photos/garage/07.jpg": "Looking in from the door, about 9.2 m deep",
        "photos/garage/08.jpg": "Looking out to the door (approx. 295 cm wide, 190 cm high)",
        "photos/garage/09.jpg": "Red-brick side wall and wooden roof beams",
        "photos/garage/02.jpg": "Breaker box and outlets by the door"
      }
    },

    id: {
      title: "Disewakan: Ruko & Garasi",
      area: "Alamat lengkap diberikan saat Anda membuat janji kunjungan",
      bookingNote: "Silakan lihat foto dan informasinya terlebih dahulu. Jika tertarik, isi formulir janji di bagian bawah, pemilik akan menelepon Anda.",
      owner: "Pemilik: Bapak Shang",
      listings: {
        shop: {
          name: "Ruko (seluruh bangunan)", tag: "Satu bangunan",
          summary: "Disewakan satu bangunan: lantai 1 bisa untuk toko, dengan dapur di belakang; lantai 2 ada tiga kamar kecil untuk tinggal; kamar mandi di lantai 1 dan lantai 2; ruang kecil di lantai 3 untuk menjemur pakaian.",
          facts: [
            ["Sewa", "NT$10.000 / bulan (bisa nego untuk sewa jangka panjang)"],
            ["Bayar 1 tahun sekaligus", "NT$100.000 (gratis 2 bulan, hemat NT$20.000)"],
            ["Uang jaminan", "NT$20.000"],
            ["Lantai 1", "Ruang toko, dapur di belakang, 1 kamar mandi"],
            ["Lantai 2", "3 kamar tidur kecil, 1 kamar mandi"],
            ["Lantai 3", "Ruang tangga kecil, bisa untuk menjemur pakaian"],
            ["Peralatan tersedia", "Mesin cuci, pemanas air, dll. (disediakan pemilik)"],
            ["Cocok untuk", "Toko sekaligus tempat tinggal"],
            ["Masa sewa minimum", "6 bulan"]
          ],
          notes: [
            "Perhatian: dinding bersama antara lantai 2 dan lantai 3 bocor saat topan atau hujan lebat. Mohon dipertimbangkan dengan baik. Jika Anda melakukan perbaikan permanen, biayanya dapat dibicarakan dengan pemilik untuk dipotong dari sewa.",
            "Furnitur dan peralatan lainnya harap dibeli sendiri. Biayanya dapat dibicarakan dengan pemilik untuk dipotong dari sewa."
          ]
        },
        garage: {
          name: "Garasi (di seberang jalan)", tag: "Garasi",
          summary: "Garasi bata tepat di seberang ruko, kedalaman sekitar 9,2 m dan lebar sekitar 3,3 m (sekitar 30 m²). Bisa untuk parkir atau gudang.",
          facts: [
            ["Sewa", "NT$2.000 / bulan"],
            ["Bayar 1 tahun sekaligus", "NT$20.000 (hemat NT$4.000)"],
            ["Uang jaminan", "NT$6.000"],
            ["Ukuran dalam", "sekitar 920 cm (dalam) × 330 cm (lebar)"],
            ["Pintu", "Rolling door, lebar sekitar 295 cm × tinggi sekitar 190 cm"],
            ["Kendaraan", "Mobil sedan dan SUV (tinggi di bawah 190 cm)"],
            ["Listrik", "Ada panel listrik dan stopkontak dekat pintu"],
            ["Masa sewa minimum", "6 bulan"]
          ],
          notes: ["Bagian dalam sudah dikosongkan (foto diambil Desember 2026) dan siap digunakan."]
        }
      },
      captions: {
        "photos/shop/01.jpg": "Toko lantai 1, tampak dalam",
        "photos/shop/02.jpg": "Toko lantai 1, tampak ke arah pintu aluminium",
        "photos/shop/03.jpg": "Teras beratap di depan toko",
        "photos/shop/04.jpg": "Sisi lain teras",
        "photos/shop/05.jpg": "Bagian belakang lantai 1, kamar kecil di bawah tangga",
        "photos/shop/06.jpg": "Kamar kecil di bawah tangga",
        "photos/shop/07.jpg": "Dapur di belakang",
        "photos/shop/08.jpg": "Area cuci dan pemanas air listrik di samping dapur",
        "photos/shop/09.jpg": "Lorong menuju kamar mandi",
        "photos/shop/10.jpg": "Kamar mandi (bak mandi, toilet)",
        "photos/shop/11.jpg": "Kamar mandi kedua (bak mandi, toilet, wastafel)",
        "photos/shop/12.jpg": "Kamar lantai 2",
        "photos/shop/13.jpg": "Kamar lantai 2 (ada rak)",
        "photos/shop/14.jpg": "Kamar lantai 2 (jendela besar)",
        "photos/shop/15.jpg": "Kamar lantai 2, sudut lain",
        "photos/shop/16.jpg": "Tangga ke lantai 3 (lantai 3 untuk menjemur pakaian)",
        "photos/garage/05.jpg": "Pintu garasi (rolling door)",
        "photos/garage/06.jpg": "Rolling door terbuka, bagian dalam sudah kosong",
        "photos/garage/07.jpg": "Tampak dari pintu ke dalam, kedalaman sekitar 9,2 m",
        "photos/garage/08.jpg": "Tampak dari dalam ke pintu (lebar sekitar 295 cm, tinggi sekitar 190 cm)",
        "photos/garage/09.jpg": "Dinding bata merah dan balok kayu atap",
        "photos/garage/02.jpg": "Panel listrik dan stopkontak dekat pintu"
      }
    },

    vi: {
      title: "Cho thuê: Nhà mặt tiền & Gara",
      area: "Địa chỉ cụ thể sẽ được cung cấp khi bạn đặt lịch xem nhà",
      bookingNote: "Vui lòng xem ảnh và thông tin trước. Nếu quan tâm, hãy điền mẫu đặt lịch ở cuối trang, chủ nhà sẽ gọi lại cho bạn.",
      owner: "Chủ nhà: ông Shang",
      listings: {
        shop: {
          name: "Nhà mặt tiền (nguyên căn)", tag: "Nguyên căn",
          summary: "Cho thuê nguyên căn: tầng 1 có thể làm cửa hàng, phía sau có bếp; tầng 2 có ba phòng nhỏ để ở; tầng 1 và tầng 2 mỗi tầng có một phòng tắm; tầng 3 có khoảng nhỏ để phơi đồ.",
          facts: [
            ["Giá thuê", "10.000 Đài tệ / tháng (thuê dài hạn có thể thương lượng)"],
            ["Trả trước 1 năm", "100.000 Đài tệ (miễn 2 tháng, tiết kiệm 20.000 Đài tệ)"],
            ["Tiền cọc", "20.000 Đài tệ"],
            ["Tầng 1", "Mặt bằng cửa hàng, bếp phía sau, 1 phòng tắm"],
            ["Tầng 2", "3 phòng ngủ nhỏ, 1 phòng tắm"],
            ["Tầng 3", "Khoảng cầu thang nhỏ, có thể dùng để phơi đồ"],
            ["Thiết bị có sẵn", "Máy giặt, bình nóng lạnh, v.v. (chủ nhà cung cấp)"],
            ["Phù hợp", "Vừa kinh doanh vừa ở"],
            ["Thời hạn thuê tối thiểu", "6 tháng"]
          ],
          notes: [
            "Lưu ý: bức tường chung giữa tầng 2 và tầng 3 bị thấm nước khi có bão hoặc mưa lớn, xin cân nhắc kỹ. Nếu bạn sửa chữa triệt để, chi phí có thể thương lượng với chủ nhà để trừ vào tiền thuê.",
            "Vui lòng tự mua đồ nội thất và các thiết bị khác. Chi phí có thể thương lượng với chủ nhà để trừ vào tiền thuê."
          ]
        },
        garage: {
          name: "Gara (đối diện)", tag: "Gara",
          summary: "Gara xây gạch ngay đối diện cửa hàng, sâu khoảng 9,2 m, rộng khoảng 3,3 m (khoảng 30 m²). Có thể đỗ xe hoặc làm kho.",
          facts: [
            ["Giá thuê", "2.000 Đài tệ / tháng"],
            ["Trả trước 1 năm", "20.000 Đài tệ (tiết kiệm 4.000 Đài tệ)"],
            ["Tiền cọc", "6.000 Đài tệ"],
            ["Kích thước bên trong", "sâu khoảng 920 cm × rộng khoảng 330 cm"],
            ["Cửa", "Cửa cuốn, rộng khoảng 295 cm × cao khoảng 190 cm"],
            ["Loại xe", "Ô tô con, SUV (chiều cao dưới 190 cm)"],
            ["Điện", "Có hộp điện và ổ cắm gần cửa"],
            ["Thời hạn thuê tối thiểu", "6 tháng"]
          ],
          notes: ["Bên trong đã được dọn trống (ảnh chụp tháng 12/2026), có thể sử dụng ngay."]
        }
      },
      captions: {
        "photos/shop/01.jpg": "Cửa hàng tầng 1, nhìn vào trong",
        "photos/shop/02.jpg": "Cửa hàng tầng 1, nhìn ra dãy cửa nhôm",
        "photos/shop/03.jpg": "Hiên trước cửa hàng",
        "photos/shop/04.jpg": "Phía bên kia hiên",
        "photos/shop/05.jpg": "Phía sau tầng 1, phòng nhỏ dưới cầu thang",
        "photos/shop/06.jpg": "Phòng nhỏ dưới cầu thang",
        "photos/shop/07.jpg": "Bếp phía sau",
        "photos/shop/08.jpg": "Khu giặt đồ và bình nóng lạnh cạnh bếp",
        "photos/shop/09.jpg": "Lối đi vào phòng tắm",
        "photos/shop/10.jpg": "Phòng tắm (bồn tắm, bồn cầu)",
        "photos/shop/11.jpg": "Phòng tắm thứ hai (bồn tắm, bồn cầu, bồn rửa)",
        "photos/shop/12.jpg": "Phòng tầng 2",
        "photos/shop/13.jpg": "Phòng tầng 2 (có kệ)",
        "photos/shop/14.jpg": "Phòng tầng 2 (cửa sổ lớn)",
        "photos/shop/15.jpg": "Phòng tầng 2, góc khác",
        "photos/shop/16.jpg": "Cầu thang lên tầng 3 (tầng 3 để phơi đồ)",
        "photos/garage/05.jpg": "Cửa gara (cửa cuốn)",
        "photos/garage/06.jpg": "Mở cửa cuốn, bên trong đã dọn trống",
        "photos/garage/07.jpg": "Nhìn từ cửa vào, sâu khoảng 9,2 m",
        "photos/garage/08.jpg": "Nhìn từ trong ra cửa (rộng khoảng 295 cm, cao khoảng 190 cm)",
        "photos/garage/09.jpg": "Tường gạch đỏ và xà gỗ mái",
        "photos/garage/02.jpg": "Hộp điện và ổ cắm gần cửa"
      }
    }
  }
};
