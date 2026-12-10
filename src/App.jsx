import React, { useState, useMemo, useRef } from "react";

// --- GENERATOR 320+ ELEMEN DESAIN SIAP PAKAI ---
const generateElementLibrary = () => {
  const library = [];
  let idCounter = 1;

  const palette = [
    "#ef4444", "#f97316", "#f59e0b", "#eab308", "#84cc16",
    "#22c55e", "#10b981", "#14b8a6", "#06b6d4", "#0ea5e9",
    "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#d946ef",
    "#ec4899", "#f43f5e", "#1e293b", "#64748b", "#ffffff"
  ];

  // 1. 120 Elemen Bentuk Geometris (Kotak, Lingkaran, Pil, Kartu, Garis)
  const shapeVariants = [
    { label: "Kotak", radius: "4px", w: 90, h: 90 },
    { label: "Sudut Halus", radius: "18px", w: 100, h: 100 },
    { label: "Lingkaran", radius: "50%", w: 90, h: 90 },
    { label: "Kapsul", radius: "999px", w: 130, h: 48 },
    { label: "Banner", radius: "8px", w: 160, h: 44 },
    { label: "Garis", radius: "4px", w: 150, h: 8 },
  ];

  shapeVariants.forEach((variant) => {
    palette.forEach((color, idx) => {
      library.push({
        id: `preset-${idCounter++}`,
        category: "Bentuk",
        name: `${variant.label} #${idx + 1}`,
        kind: "shape",
        color,
        borderRadius: variant.radius,
        width: variant.w,
        height: variant.h,
        text: "",
        fontSize: 16,
      });
    });
  });

  // 2. 120 Elemen Ikon & Simbol Visual
  const icons = [
    "⭐", "🔥", "💡", "🚀", "🎯", "🏆", "💎", "🎨", "📌", "📎",
    "✅", "❌", "⚡", "🌈", "☀️", "🌙", "☁️", "❄️", "🍀", "🌸",
    "🌻", "🌿", "🍎", "☕", "🎵", "🎧", "📷", "🎬", "💻", "📱",
    "🖥️", "⌨️", "🖱️", "🔋", "🔌", "📡", "🧭", "🗺️", "⏰", "📅",
    "📊", "📈", "📉", "📁", "📂", "📝", "✏️", "✒️", "📏", "📐",
    "🔍", "🔎", "🔒", "🔓", "🔑", "🛡️", "⚙️", "🔧", "🔨", "🧰",
    "❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "✨", "💫",
    "💥", "💢", "💬", "💭", "📢", "🔔", "🎁", "🎈", "🎉", "🎊",
    "👑", "🎓", "💼", "🏢", "🏠", "🌍", "✈️", "🚗", "🚲", "⛵",
    "🏀", "⚽", "🎮", "🧩", "🎲", "♟️", "🧸", "📚", "📖", "🔖",
    "🧪", "🧬", "🔬", "🔭", "🩺", "💊", "⚖️", "💰", "💳", "🧾",
    "🏷️", "📦", "🚚", "♻️", "⚠️", "ℹ️", "➕", "➖", "✖️", "➗"
  ];

  icons.forEach((icon, idx) => {
    library.push({
      id: `preset-${idCounter++}`,
      category: "Ikon",
      name: `Ikon ${icon} (${idx + 1})`,
      kind: "icon",
      color: "transparent",
      textColor: "#0f172a",
      borderRadius: "12px",
      width: 64,
      height: 64,
      text: icon,
      fontSize: 40,
    });
  });

  // 3. 80 Elemen Lencana (Badge) & Label Siap Pakai
  const badgeTexts = [
    "BARU", "PROMO", "PENTING", "VIP", "PRO", "2026", "TOP 1", "BEST",
    "DISKON", "GRATIS", "UPDATE", "HOT", "LIVE", "INFO", "TIPS", "IDE",
    "TARGET", "FOKUS", "SUKSES", "KREATIF", "DESAIN", "KERJA", "CV", "RISET",
    "KISI-KISI", "UJIAN", "LULUS", "POIN", "CATATAN", "RINGKASAN", "BAB 1", "BAB 2",
    "BAB 3", "FINAL", "DRAFT", "REVISI", "OK", "CEK", "MULAI", "SELESAI"
  ];

  badgeTexts.forEach((label, idx) => {
    const bg = palette[idx % 16];
    library.push({
      id: `preset-${idCounter++}`,
      category: "Lencana",
      name: `Lencana ${label}`,
      kind: "badge",
      color: bg,
      textColor: "#ffffff",
      borderRadius: idx % 2 === 0 ? "999px" : "8px",
      width: 115,
      height: 38,
      text: label,
      fontSize: 13,
    });
    library.push({
      id: `preset-${idCounter++}`,
      category: "Tipografi",
      name: `Judul ${label}`,
      kind: "text",
      color: "transparent",
      textColor: "#0f172a",
      borderRadius: "4px",
      width: 160,
      height: 44,
      text: label,
      fontSize: 24,
    });
  });

  return library; // Total: 120 + 120 + 80 = 320 elemen
};

const PRESET_ELEMENTS = generateElementLibrary();

export default function App() {
  const [activeTab, setActiveTab] = useState("studio"); // 'studio' | 'cv' | 'kisikisi'

  // ==================== STATE 1: STUDIO DESAIN KANVAS ====================
  const [canvasBg, setCanvasBg] = useState("#ffffff");
  const [canvasItems, setCanvasItems] = useState([
    {
      uid: "item-init-1",
      kind: "shape",
      color: "#3b82f6",
      textColor: "#ffffff",
      borderRadius: "16px",
      width: 240,
      height: 110,
      text: "",
      fontSize: 16,
      x: 60,
      y: 60,
    },
    {
      uid: "item-init-2",
      kind: "text",
      color: "transparent",
      textColor: "#ffffff",
      borderRadius: "4px",
      width: 220,
      height: 50,
      text: "Design Aim Kit",
      fontSize: 26,
      x: 75,
      y: 90,
    },
    {
      uid: "item-init-3",
      kind: "icon",
      color: "transparent",
      textColor: "#0f172a",
      borderRadius: "12px",
      width: 70,
      height: 70,
      text: "🚀",
      fontSize: 44,
      x: 340,
      y: 80,
    },
  ]);
  const [selectedUid, setSelectedUid] = useState("item-init-1");
  const [searchElem, setSearchElem] = useState("");
  const [elemCategory, setElemCategory] = useState("Semua");

  // State Pembuat Elemen Sendiri (Custom Element Builder)
  const [customElements, setCustomElements] = useState([]);
  const [customName, setCustomName] = useState("Elemenku 1");
  const [customKind, setCustomKind] = useState("badge");
  const [customText, setCustomText] = useState("CUSTOM");
  const [customBg, setCustomBg] = useState("#10b981");
  const [customTextColor, setCustomTextColor] = useState("#ffffff");
  const [customRadius, setCustomRadius] = useState(14);
  const [customW, setCustomW] = useState(120);
  const [customH, setCustomH] = useState(50);

  const draggingRef = useRef(null);

  const allElements = useMemo(
    () => [...customElements, ...PRESET_ELEMENTS],
    [customElements]
  );

  const filteredElements = useMemo(() => {
    return allElements.filter((el) => {
      const matchCat =
        elemCategory === "Semua" || el.category === elemCategory;
      const matchSearch = el.name
        .toLowerCase()
        .includes(searchElem.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [allElements, elemCategory, searchElem]);

  const selectedItem = canvasItems.find((i) => i.uid === selectedUid) || null;

  const addElementToCanvas = (el) => {
    const newItem = {
      ...el,
      uid: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      x: 80 + ((canvasItems.length * 25) % 220),
      y: 80 + ((canvasItems.length * 25) % 180),
    };
    setCanvasItems((prev) => [...prev, newItem]);
    setSelectedUid(newItem.uid);
  };

  const handleCreateCustomElement = (e) => {
    e.preventDefault();
    const newCustom = {
      id: `custom-${Date.now()}`,
      category: "Buatan Sendiri",
      name: customName.trim() || `Custom #${customElements.length + 1}`,
      kind: customKind,
      color: customKind === "text" || customKind === "icon" ? "transparent" : customBg,
      textColor: customTextColor,
      borderRadius: `${customRadius}px`,
      width: Number(customW) || 100,
      height: Number(customH) || 50,
      text: customKind === "shape" ? "" : customText,
      fontSize: customKind === "icon" ? 38 : 16,
    };
    setCustomElements((prev) => [newCustom, ...prev]);
    addElementToCanvas(newCustom);
    setCustomName(`Elemenku ${customElements.length + 2}`);
  };

  const updateSelectedItem = (patch) => {
    if (!selectedUid) return;
    setCanvasItems((prev) =>
      prev.map((item) => (item.uid === selectedUid ? { ...item, ...patch } : item))
    );
  };

  const deleteSelectedItem = () => {
    if (!selectedUid) return;
    setCanvasItems((prev) => prev.filter((item) => item.uid !== selectedUid));
    setSelectedUid(null);
  };

  const handleCanvasMouseDown = (e, uid) => {
    e.stopPropagation();
    setSelectedUid(uid);
    const target = canvasItems.find((item) => item.uid === uid);
    if (!target) return;
    draggingRef.current = {
      uid,
      startX: e.clientX - target.x,
      startY: e.clientY - target.y,
    };
  };

  const handleCanvasMouseMove = (e) => {
    if (!draggingRef.current) return;
    const { uid, startX, startY } = draggingRef.current;
    const nextX = Math.max(0, Math.min(620, e.clientX - startX));
    const nextY = Math.max(0, Math.min(420, e.clientY - startY));
    setCanvasItems((prev) =>
      prev.map((item) =>
        item.uid === uid ? { ...item, x: nextX, y: nextY } : item
      )
    );
  };

  const handleCanvasMouseUp = () => {
    draggingRef.current = null;
  };

  // ==================== STATE 2: PEMBUAT CV KERJA ====================
  const [cvData, setCvData] = useState({
    fullName: "Nama Lengkap Anda",
    role: "Staf Administrasi / Desainer Grafis",
    email: "email@contoh.com",
    phone: "0812-3456-7890",
    location: "Jawa Tengah, Indonesia",
    accentColor: "#1d4ed8",
    summary:
      "Lulusan yang teliti, komunikatif, dan terbiasa mengelola dokumen kerja serta desain visual secara rapi dan tepat waktu.",
    experience: [
      {
        id: 1,
        position: "Magang / Asisten Administrasi",
        company: "PT Maju Bersama",
        period: "2025 - 2026",
        desc: "Mengelola pengarsipan data, menyusun laporan mingguan, dan membantu pembuatan materi presentasi.",
      },
    ],
    education: [
      {
        id: 1,
        school: "SMK / Universitas Negeri",
        major: "Multimedia / Manajemen",
        year: "2023 - 2026",
      },
    ],
    skills: "Desain Grafis, Microsoft Office, Pengolahan Data, Komunikasi Tim, Manajemen Waktu",
  });

  const addCvExperience = () => {
    setCvData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now(),
          position: "Posisi Baru",
          company: "Nama Perusahaan",
          period: "2026",
          desc: "Deskripsi tugas dan pencapaian utama.",
        },
      ],
    }));
  };

  const updateCvExp = (id, field, val) => {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: val } : exp
      ),
    }));
  };

  // ==================== STATE 3: PENELITI KISI-KISI ====================
  const [kisiList, setKisiList] = useState([
    {
      id: 1,
      mapel: "Informatika",
      topik: "Struktur Data & Algoritma Dasar",
      indikator: "Mampu menganalisis alur logika percabangan dan perulangan pada studi kasus.",
      level: "Sedang",
      status: "Dipahami",
      catatan: "Fokus pada contoh pseudocode dan diagram alir.",
    },
    {
      id: 2,
      mapel: "Desain Komunikasi Visual",
      topik: "Komposisi Warna & Tipografi",
      indikator: "Menentukan kontras warna dan hierarki huruf yang mudah dibaca.",
      level: "Mudah",
      status: "Perlu Latihan",
      catatan: "Bandingkan kombinasi warna komplementer dan monokrom.",
    },
  ]);
  const [kisiForm, setKisiForm] = useState({
    mapel: "",
    topik: "",
    indikator: "",
    level: "Sedang",
    catatan: "",
  });
  const [kisiFilter, setKisiFilter] = useState("Semua");

  const handleAddKisi = (e) => {
    e.preventDefault();
    if (!kisiForm.topik.trim()) return;
    setKisiList((prev) => [
      {
        id: Date.now(),
        mapel: kisiForm.mapel.trim() || "Umum",
        topik: kisiForm.topik.trim(),
        indikator: kisiForm.indikator.trim() || "Belum ada indikator rinci.",
        level: kisiForm.level,
        status: "Belum Diteliti",
        catatan: kisiForm.catatan.trim(),
      },
      ...prev,
    ]);
    setKisiForm({ mapel: "", topik: "", indikator: "", level: "Sedang", catatan: "" });
  };

  const cycleKisiStatus = (id) => {
    const order = ["Belum Diteliti", "Perlu Latihan", "Dipahami"];
    setKisiList((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextIdx = (order.indexOf(item.status) + 1) % order.length;
        return { ...item, status: order[nextIdx] };
      })
    );
  };

  const filteredKisi = kisiList.filter(
    (k) => kisiFilter === "Semua" || k.status === kisiFilter
  );

  // ==================== TAMPILAN UTAMA ====================
  return (
    <div style={styles.app}>
      {/* HEADER NAVIGASI */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.brand}>Design Aim Kit Studio</h1>
          <p style={styles.brandSub}>
            Studio Desain ({allElements.length} Elemen) • Pembuat CV • Peneliti Kisi-Kisi
          </p>
        </div>
        <nav style={styles.nav}>
          <button
            onClick={() => setActiveTab("studio")}
            style={activeTab === "studio" ? styles.navBtnActive : styles.navBtn}
          >
            🎨 Studio Desain
          </button>
          <button
            onClick={() => setActiveTab("cv")}
            style={activeTab === "cv" ? styles.navBtnActive : styles.navBtn}
          >
            📄 Pembuat CV Kerja
          </button>
          <button
            onClick={() => setActiveTab("kisikisi")}
            style={activeTab === "kisikisi" ? styles.navBtnActive : styles.navBtn}
          >
            🔍 Peneliti Kisi-Kisi
          </button>
        </nav>
      </header>

      {/* ==================== TAB 1: STUDIO DESAIN ==================== */}
      {activeTab === "studio" && (
        <div style={styles.studioGrid}>
          {/* PANEL KIRI: KOLEKSI 320+ ELEMEN & PEMBUAT ELEMEN SENDIRI */}
          <aside style={styles.panel}>
            <h2 style={styles.panelTitle}>
              Koleksi Elemen ({allElements.length})
            </h2>

            <input
              type="text"
              placeholder="Cari elemen (misal: Kotak, Bintang, Lencana)..."
              value={searchElem}
              onChange={(e) => setSearchElem(e.target.value)}
              style={styles.input}
            />

            <div style={styles.chipRow}>
              {["Semua", "Buatan Sendiri", "Bentuk", "Ikon", "Lencana", "Tipografi"].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setElemCategory(cat)}
                    style={
                      elemCategory === cat ? styles.chipActive : styles.chip
                    }
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div style={styles.elementGallery}>
              {filteredElements.map((el) => (
                <button
                  key={el.id}
                  onClick={() => addElementToCanvas(el)}
                  title={`Klik untuk tambah: ${el.name}`}
                  style={styles.elementCard}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      backgroundColor: el.color,
                      color: el.textColor || "#0f172a",
                      borderRadius: el.borderRadius,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: el.kind === "icon" ? 22 : 10,
                      fontWeight: 700,
                      border:
                        el.color === "#ffffff" || el.color === "transparent"
                          ? "1px solid #cbd5e1"
                          : "none",
                      overflow: "hidden",
                    }}
                  >
                    {el.text}
                  </div>
                  <span style={styles.elementLabel}>{el.name}</span>
                </button>
              ))}
            </div>

            <hr style={styles.divider} />

            {/* FORM BUAT ELEMEN SENDIRI */}
            <form onSubmit={handleCreateCustomElement} style={styles.formBox}>
              <h3 style={styles.subTitle}>✨ Buat Elemen Sendiri</h3>
              <input
                type="text"
                placeholder="Nama elemen"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                style={styles.input}
              />
              <div style={styles.row2}>
                <select
                  value={customKind}
                  onChange={(e) => setCustomKind(e.target.value)}
                  style={styles.input}
                >
                  <option value="badge">Lencana / Kartu</option>
                  <option value="shape">Bentuk Polos</option>
                  <option value="text">Teks / Judul</option>
                  <option value="icon">Emoji / Simbol</option>
                </select>
                {customKind !== "shape" && (
                  <input
                    type="text"
                    placeholder="Isi teks / emoji"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    style={styles.input}
                  />
                )}
              </div>

              <div style={styles.row2}>
                <label style={styles.smallLabel}>
                  Warna Latar
                  <input
                    type="color"
                    value={customBg}
                    onChange={(e) => setCustomBg(e.target.value)}
                  />
                </label>
                <label style={styles.smallLabel}>
                  Warna Teks
                  <input
                    type="color"
                    value={customTextColor}
                    onChange={(e) => setCustomTextColor(e.target.value)}
                  />
                </label>
              </div>

              <label style={styles.smallLabel}>
                Sudut Melengkung: {customRadius}px
                <input
                  type="range"
                  min="0"
                  max="60"
                  value={customRadius}
                  onChange={(e) => setCustomRadius(Number(e.target.value))}
                />
              </label>

              <div style={styles.row2}>
                <label style={styles.smallLabel}>
                  Lebar: {customW}px
                  <input
                    type="range"
                    min="40"
                    max="260"
                    value={customW}
                    onChange={(e) => setCustomW(Number(e.target.value))}
                  />
                </label>
                <label style={styles.smallLabel}>
                  Tinggi: {customH}px
                  <input
                    type="range"
                    min="20"
                    max="200"
                    value={customH}
                    onChange={(e) => setCustomH(Number(e.target.value))}
                  />
                </label>
              </div>

              <button type="submit" style={styles.primaryBtn}>
                + Simpan & Taruh di Kanvas
              </button>
            </form>
          </aside>

          {/* PANEL TENGAH: AREA KANVAS INTERAKTIF */}
          <main style={styles.canvasWrapper}>
            <div style={styles.canvasToolbar}>
              <label style={styles.smallLabel}>
                Warna Kanvas:
                <input
                  type="color"
                  value={canvasBg}
                  onChange={(e) => setCanvasBg(e.target.value)}
                />
              </label>
              <button
                onClick={() => setCanvasItems([])}
                style={styles.secondaryBtn}
              >
                Bersihkan Kanvas
              </button>
            </div>

            <div
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              onMouseLeave={handleCanvasMouseUp}
              onMouseDown={() => setSelectedUid(null)}
              style={{
                ...styles.canvasBoard,
                backgroundColor: canvasBg,
              }}
            >
              {canvasItems.map((item) => {
                const isSelected = item.uid === selectedUid;
                return (
                  <div
                    key={item.uid}
                    onMouseDown={(e) => handleCanvasMouseDown(e, item.uid)}
                    style={{
                      position: "absolute",
                      left: item.x,
                      top: item.y,
                      width: item.width,
                      height: item.height,
                      backgroundColor: item.color,
                      color: item.textColor || "#0f172a",
                      borderRadius: item.borderRadius,
                      fontSize: `${item.fontSize}px`,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      cursor: "grab",
                      userSelect: "none",
                      outline: isSelected ? "2px dashed #2563eb" : "none",
                      outlineOffset: "3px",
                      padding: "4px",
                      boxSizing: "border-box",
                    }}
                  >
                    {item.text}
                  </div>
                );
              })}
            </div>
            <p style={styles.hintText}>
              Tip: Klik elemen di kiri untuk menambahkan, lalu geser langsung di atas kanvas.
            </p>
          </main>

          {/* PANEL KANAN: INSPEKTOR PROPERTI ELEMEN TERPILIH */}
          <aside style={styles.panel}>
            <h2 style={styles.panelTitle}>Edit Elemen Terpilih</h2>
            {selectedItem ? (
              <div style={styles.formBox}>
                {selectedItem.kind !== "shape" && (
                  <label style={styles.smallLabel}>
                    Teks / Simbol
                    <input
                      type="text"
                      value={selectedItem.text}
                      onChange={(e) =>
                        updateSelectedItem({ text: e.target.value })
                      }
                      style={styles.input}
                    />
                  </label>
                )}

                <label style={styles.smallLabel}>
                  Lebar ({selectedItem.width}px)
                  <input
                    type="range"
                    min="24"
                    max="450"
                    value={selectedItem.width}
                    onChange={(e) =>
                      updateSelectedItem({ width: Number(e.target.value) })
                    }
                  />
                </label>

                <label style={styles.smallLabel}>
                  Tinggi ({selectedItem.height}px)
                  <input
                    type="range"
                    min="12"
                    max="350"
                    value={selectedItem.height}
                    onChange={(e) =>
                      updateSelectedItem({ height: Number(e.target.value) })
                    }
                  />
                </label>

                <label style={styles.smallLabel}>
                  Ukuran Huruf ({selectedItem.fontSize}px)
                  <input
                    type="range"
                    min="10"
                    max="80"
                    value={selectedItem.fontSize}
                    onChange={(e) =>
                      updateSelectedItem({ fontSize: Number(e.target.value) })
                    }
                  />
                </label>

                {selectedItem.color !== "transparent" && (
                  <label style={styles.smallLabel}>
                    Warna Latar
                    <input
                      type="color"
                      value={selectedItem.color}
                      onChange={(e) =>
                        updateSelectedItem({ color: e.target.value })
                      }
                    />
                  </label>
                )}

                <label style={styles.smallLabel}>
                  Warna Teks
                  <input
                    type="color"
                    value={selectedItem.textColor || "#0f172a"}
                    onChange={(e) =>
                      updateSelectedItem({ textColor: e.target.value })
                    }
                  />
                </label>

                <button onClick={deleteSelectedItem} style={styles.dangerBtn}>
                  Hapus Elemen Ini
                </button>
              </div>
            ) : (
              <p style={styles.hintText}>
                Klik salah satu elemen di kanvas untuk mengubah ukuran, teks, atau warnanya.
              </p>
            )}
          </aside>
        </div>
      )}

      {/* ==================== TAB 2: PEMBUAT CV KERJA ==================== */}
      {activeTab === "cv" && (
        <div style={styles.twoColGrid}>
          <section style={styles.panel}>
            <div style={styles.rowBetween}>
              <h2 style={styles.panelTitle}>Data CV Kerja</h2>
              <button onClick={() => window.print()} style={styles.primaryBtn}>
                🖨️ Cetak / Simpan PDF
              </button>
            </div>

            <div style={styles.formBox}>
              <label style={styles.smallLabel}>
                Warna Tema CV
                <input
                  type="color"
                  value={cvData.accentColor}
                  onChange={(e) =>
                    setCvData({ ...cvData, accentColor: e.target.value })
                  }
                />
              </label>

              <input
                type="text"
                placeholder="Nama Lengkap"
                value={cvData.fullName}
                onChange={(e) =>
                  setCvData({ ...cvData, fullName: e.target.value })
                }
                style={styles.input}
              />
              <input
                type="text"
                placeholder="Jabatan / Posisi yang Dilamar"
                value={cvData.role}
                onChange={(e) => setCvData({ ...cvData, role: e.target.value })}
                style={styles.input}
              />
              <div style={styles.row2}>
                <input
                  type="text"
                  placeholder="Email"
                  value={cvData.email}
                  onChange={(e) =>
                    setCvData({ ...cvData, email: e.target.value })
                  }
                  style={styles.input}
                />
                <input
                  type="text"
                  placeholder="Nomor HP"
                  value={cvData.phone}
                  onChange={(e) =>
                    setCvData({ ...cvData, phone: e.target.value })
                  }
                  style={styles.input}
                />
              </div>
              <input
                type="text"
                placeholder="Domisili / Kota"
                value={cvData.location}
                onChange={(e) =>
                  setCvData({ ...cvData, location: e.target.value })
                }
                style={styles.input}
              />

              <textarea
                rows={3}
                placeholder="Ringkasan Profil Singkat"
                value={cvData.summary}
                onChange={(e) =>
                  setCvData({ ...cvData, summary: e.target.value })
                }
                style={styles.textarea}
              />

              <div style={styles.rowBetween}>
                <h3 style={styles.subTitle}>Pengalaman Kerja / Magang</h3>
                <button
                  type="button"
                  onClick={addCvExperience}
                  style={styles.secondaryBtn}
                >
                  + Tambah
                </button>
              </div>
              {cvData.experience.map((exp) => (
                <div key={exp.id} style={styles.subCard}>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) =>
                      updateCvExp(exp.id, "position", e.target.value)
                    }
                    placeholder="Posisi"
                    style={styles.input}
                  />
                  <div style={styles.row2}>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) =>
                        updateCvExp(exp.id, "company", e.target.value)
                      }
                      placeholder="Perusahaan"
                      style={styles.input}
                    />
                    <input
                      type="text"
                      value={exp.period}
                      onChange={(e) =>
                        updateCvExp(exp.id, "period", e.target.value)
                      }
                      placeholder="Tahun"
                      style={styles.input}
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={exp.desc}
                    onChange={(e) =>
                      updateCvExp(exp.id, "desc", e.target.value)
                    }
                    placeholder="Deskripsi pekerjaan"
                    style={styles.textarea}
                  />
                </div>
              ))}

              <h3 style={styles.subTitle}>Pendidikan Terakhir</h3>
              <input
                type="text"
                value={cvData.education[0].school}
                onChange={(e) =>
                  setCvData({
                    ...cvData,
                    education: [
                      { ...cvData.education[0], school: e.target.value },
                    ],
                  })
                }
                placeholder="Nama Sekolah / Kampus"
                style={styles.input}
              />
              <div style={styles.row2}>
                <input
                  type="text"
                  value={cvData.education[0].major}
                  onChange={(e) =>
                    setCvData({
                      ...cvData,
                      education: [
                        { ...cvData.education[0], major: e.target.value },
                      ],
                    })
                  }
                  placeholder="Jurusan"
                  style={styles.input}
                />
                <input
                  type="text"
                  value={cvData.education[0].year}
                  onChange={(e) =>
                    setCvData({
                      ...cvData,
                      education: [
                        { ...cvData.education[0], year: e.target.value },
                      ],
                    })
                  }
                  placeholder="Tahun Lulus"
                  style={styles.input}
                />
              </div>

              <h3 style={styles.subTitle}>Keahlian (pisahkan dengan koma)</h3>
              <input
                type="text"
                value={cvData.skills}
                onChange={(e) =>
                  setCvData({ ...cvData, skills: e.target.value })
                }
                style={styles.input}
              />
            </div>
          </section>

          {/* PRATINJAU KERTAS CV */}
          <section style={styles.cvPaper}>
            <div
              style={{
                borderBottom: `4px solid ${cvData.accentColor}`,
                paddingBottom: "16px",
                marginBottom: "18px",
              }}
            >
              <h2 style={{ margin: 0, fontSize: "28px", color: "#0f172a" }}>
                {cvData.fullName}
              </h2>
              <p
                style={{
                  margin: "4px 0 8px",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: cvData.accentColor,
                }}
              >
                {cvData.role}
              </p>
              <p style={{ margin: 0, fontSize: "13px", color: "#475569" }}>
                {cvData.email} • {cvData.phone} • {cvData.location}
              </p>
            </div>

            <div style={styles.cvSection}>
              <h3 style={{ ...styles.cvHeading, color: cvData.accentColor }}>
                RINGKASAN PROFIL
              </h3>
              <p style={styles.cvText}>{cvData.summary}</p>
            </div>

            <div style={styles.cvSection}>
              <h3 style={{ ...styles.cvHeading, color: cvData.accentColor }}>
                PENGALAMAN KERJA
              </h3>
              {cvData.experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: "12px" }}>
                  <div style={styles.rowBetween}>
                    <strong style={{ color: "#0f172a" }}>{exp.position}</strong>
                    <span style={{ fontSize: "13px", color: "#64748b" }}>
                      {exp.period}
                    </span>
                  </div>
                  <div style={{ fontSize: "14px", color: "#334155" }}>
                    {exp.company}
                  </div>
                  <p style={styles.cvText}>{exp.desc}</p>
                </div>
              ))}
            </div>

            <div style={styles.cvSection}>
              <h3 style={{ ...styles.cvHeading, color: cvData.accentColor }}>
                PENDIDIKAN
              </h3>
              <div style={styles.rowBetween}>
                <strong style={{ color: "#0f172a" }}>
                  {cvData.education[0].school}
                </strong>
                <span style={{ fontSize: "13px", color: "#64748b" }}>
                  {cvData.education[0].year}
                </span>
              </div>
              <p style={styles.cvText}>{cvData.education[0].major}</p>
            </div>

            <div style={styles.cvSection}>
              <h3 style={{ ...styles.cvHeading, color: cvData.accentColor }}>
                KEAHLIAN
              </h3>
              <div style={styles.chipRow}>
                {cvData.skills
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((skill, idx) => (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: "#f1f5f9",
                        color: "#0f172a",
                        padding: "5px 10px",
                        borderRadius: "6px",
                        fontSize: "13px",
                        fontWeight: 500,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 3: PENELITI KISI-KISI ==================== */}
      {activeTab === "kisikisi" && (
        <div style={styles.twoColGrid}>
          <section style={styles.panel}>
            <h2 style={styles.panelTitle}>Tambah Butir Kisi-Kisi</h2>
            <form onSubmit={handleAddKisi} style={styles.formBox}>
              <input
                type="text"
                placeholder="Mata Pelajaran / Bidang (misal: Matematika)"
                value={kisiForm.mapel}
                onChange={(e) =>
                  setKisiForm({ ...kisiForm, mapel: e.target.value })
                }
                style={styles.input}
              />
              <input
                type="text"
                placeholder="Topik / Materi Pokok"
                value={kisiForm.topik}
                onChange={(e) =>
                  setKisiForm({ ...kisiForm, topik: e.target.value })
                }
                style={styles.input}
              />
              <textarea
                rows={3}
                placeholder="Indikator Soal / Kompetensi yang Diuji"
                value={kisiForm.indikator}
                onChange={(e) =>
                  setKisiForm({ ...kisiForm, indikator: e.target.value })
                }
                style={styles.textarea}
              />
              <select
                value={kisiForm.level}
                onChange={(e) =>
                  setKisiForm({ ...kisiForm, level: e.target.value })
                }
                style={styles.input}
              >
                <option value="Mudah">Level: Mudah (Pemahaman)</option>
                <option value="Sedang">Level: Sedang (Penerapan)</option>
                <option value="Sulit">Level: Sulit (Penalaran / HOTS)</option>
              </select>
              <textarea
                rows={2}
                placeholder="Catatan hasil penelitian / rumus / kata kunci"
                value={kisiForm.catatan}
                onChange={(e) =>
                  setKisiForm({ ...kisiForm, catatan: e.target.value })
                }
                style={styles.textarea}
              />
              <button type="submit" style={styles.primaryBtn}>
                + Masukkan ke Daftar Kisi-Kisi
              </button>
            </form>
          </section>

          <section style={styles.panel}>
            <div style={styles.rowBetween}>
              <h2 style={styles.panelTitle}>
                Hasil Penelitian Kisi-Kisi ({filteredKisi.length})
              </h2>
              <div style={styles.chipRow}>
                {["Semua", "Belum Diteliti", "Perlu Latihan", "Dipahami"].map(
                  (st) => (
                    <button
                      key={st}
                      onClick={() => setKisiFilter(st)}
                      style={
                        kisiFilter === st ? styles.chipActive : styles.chip
                      }
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>

            <div style={styles.formBox}>
              {filteredKisi.map((item) => (
                <div key={item.id} style={styles.kisiCard}>
                  <div style={styles.rowBetween}>
                    <span style={styles.badgeTag}>
                      {item.mapel} • {item.level}
                    </span>
                    <button
                      onClick={() => cycleKisiStatus(item.id)}
                      style={styles.statusBtn}
                    >
                      Status: {item.status} ↻
                    </button>
                  </div>
                  <h3 style={{ margin: "8px 0 4px", fontSize: "17px" }}>
                    {item.topik}
                  </h3>
                  <p style={{ margin: "0 0 8px", fontSize: "14px", color: "#cbd5e1" }}>
                    <strong>Indikator:</strong> {item.indikator}
                  </p>
                  {item.catatan && (
                    <p
                      style={{
                        margin: 0,
                        fontSize: "13px",
                        backgroundColor: "#0f172a",
                        padding: "8px 10px",
                        borderRadius: "8px",
                        color: "#93c5fd",
                      }}
                    >
                      📝 {item.catatan}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

// ==================== GAYA TAMPILAN (STYLES) ====================
const styles = {
  app: {
    minHeight: "100vh",
    backgroundColor: "#0f172a",
    color: "#f8fafc",
    fontFamily: "system-ui, -apple-system, sans-serif",
    padding: "16px 24px",
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    paddingBottom: "16px",
    marginBottom: "20px",
    borderBottom: "1px solid #334155",
  },
  brand: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 800,
  },
  brandSub: {
    margin: "4px 0 0",
    fontSize: "13px",
    color: "#94a3b8",
  },
  nav: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  navBtn: {
    padding: "10px 16px",
    borderRadius: "10px",
    border: "1px solid #334155",
    backgroundColor: "#1e293b",
    color: "#e2e8f0",
    cursor: "pointer",
    fontWeight: 600,
  },
  navBtnActive: {
    padding: "10px 16px",
    borderRadius: "10px",
    border: "1px solid #3b82f6",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: 700,
  },
  studioGrid: {
    display: "grid",
    gridTemplateColumns: "320px 1fr 260px",
    gap: "18px",
    alignItems: "start",
  },
  twoColGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1.2fr",
    gap: "20px",
    alignItems: "start",
  },
  panel: {
    backgroundColor: "#1e293b",
    borderRadius: "14px",
    padding: "16px",
    border: "1px solid #334155",
  },
  panelTitle: {
    margin: "0 0 12px",
    fontSize: "17px",
    fontWeight: 700,
  },
  subTitle: {
    margin: "8px 0 4px",
    fontSize: "14px",
    fontWeight: 700,
    color: "#93c5fd",
  },
  input: {
    width: "100%",
    padding: "8px 10px",
    borderRadius: "8px",
    border: "1px solid #475569",
    backgroundColor: "#0f172a",
    color: "#f8fafc",
    fontSize: "13px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: "8px 10px",
    borderRadius: "8px",
    border: "1px solid #475569",
    backgroundColor: "#0f172a",
    color: "#f8fafc",
    fontSize: "13px",
    fontFamily: "inherit",
    boxSizing: "border-box",
  },
  chipRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    margin: "10px 0",
  },
  chip: {
    padding: "4px 10px",
    borderRadius: "999px",
    border: "1px solid #475569",
    backgroundColor: "#0f172a",
    color: "#cbd5e1",
    fontSize: "11px",
    cursor: "pointer",
  },
  chipActive: {
    padding: "4px 10px",
    borderRadius: "999px",
    border: "1px solid #3b82f6",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: 600,
    cursor: "pointer",
  },
  elementGallery: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "8px",
    maxHeight: "260px",
    overflowY: "auto",
    paddingRight: "4px",
  },
  elementCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    padding: "8px 4px",
    borderRadius: "10px",
    border: "1px solid #334155",
    backgroundColor: "#0f172a",
    color: "#e2e8f0",
    cursor: "pointer",
  },
  elementLabel: {
    fontSize: "10px",
    textAlign: "center",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    width: "100%",
  },
  divider: {
    border: "none",
    borderTop: "1px solid #334155",
    margin: "14px 0",
  },
  formBox: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  row2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px",
  },
  rowBetween: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "8px",
  },
  smallLabel: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    fontSize: "12px",
    color: "#cbd5e1",
  },
  primaryBtn: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontWeight: 700,
    fontSize: "13px",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "6px 12px",
    borderRadius: "8px",
    border: "1px solid #475569",
    backgroundColor: "#0f172a",
    color: "#e2e8f0",
    fontSize: "12px",
    cursor: "pointer",
  },
  dangerBtn: {
    padding: "9px 12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#dc2626",
    color: "#ffffff",
    fontWeight: 600,
    fontSize: "13px",
    cursor: "pointer",
  },
  canvasWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
  },
  canvasToolbar: {
    width: "100%",
    maxWidth: "720px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: "10px 16px",
    borderRadius: "12px",
    border: "1px solid #334155",
    boxSizing: "border-box",
  },
  canvasBoard: {
    position: "relative",
    width: "100%",
    maxWidth: "720px",
    height: "500px",
    borderRadius: "16px",
    boxShadow: "0 20px 45px rgba(0,0,0,0.45)",
    overflow: "hidden",
    border: "2px solid #475569",
  },
  hintText: {
    margin: 0,
    fontSize: "12px",
    color: "#94a3b8",
  },
  subCard: {
    backgroundColor: "#0f172a",
    padding: "10px",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    border: "1px solid #334155",
  },
  cvPaper: {
    backgroundColor: "#ffffff",
    color: "#1e293b",
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
    minHeight: "640px",
  },
  cvSection: {
    marginBottom: "18px",
  },
  cvHeading: {
    margin: "0 0 8px",
    fontSize: "14px",
    letterSpacing: "0.06em",
    fontWeight: 800,
  },
  cvText: {
    margin: "4px 0 0",
    fontSize: "14px",
    lineHeight: 1.5,
    color: "#334155",
  },
  kisiCard: {
    backgroundColor: "#1e293b",
    border: "1px solid #475569",
    borderRadius: "12px",
    padding: "14px",
  },
  badgeTag: {
    backgroundColor: "#0f172a",
    color: "#38bdf8",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 700,
  },
  statusBtn: {
    padding: "4px 10px",
    borderRadius: "8px",
    border: "1px solid #475569",
    backgroundColor: "#0f172a",
    color: "#f8fafc",
    fontSize: "12px",
    cursor: "pointer",
  },
};