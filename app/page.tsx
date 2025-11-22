"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";

type Scenario = {
  title: string;
  description: string;
  flow: string[];
};

type Capability = {
  name: string;
  summary: string;
  example: string;
};

type AgentType = {
  id: string;
  label: string;
  description: string;
};

const scenarios: Scenario[] = [
  {
    title: "Asisten Customer Support",
    description:
      "AI agent melayani pelanggan secara otomatis, tetapi akan mengeskalasi ke manusia jika menemukan masalah rumit.",
    flow: [
      "Menerima pertanyaan pelanggan lewat chat",
      "Memahami maksud pertanyaan dengan NLP",
      "Mencari jawaban di basis pengetahuan",
      "Mengirim jawaban dan memantau kepuasan",
      "Meneruskan ke agen manusia bila perlu"
    ]
  },
  {
    title: "Manajer Tugas Internal",
    description:
      "AI agent memantau proyek internal dan membantu tim menyelesaikan pekerjaan harian secara proaktif.",
    flow: [
      "Mengumpulkan data status tugas dari berbagai alat",
      "Menganalisis progress dan resiko keterlambatan",
      "Mengirim rekomendasi prioritas lewat email atau chat",
      "Menjalankan automasi sederhana (misal membuat tiket)",
      "Belajar dari feedback anggota tim"
    ]
  },
  {
    title: "Robot Ritel Otonom",
    description:
      "AI agent mengontrol robot fisik di toko untuk menyusun stok dan memberi informasi produk kepada pengunjung.",
    flow: [
      "Memetakan lingkungan toko secara real-time",
      "Mengidentifikasi lokasi produk yang perlu ditata",
      "Menggerakkan robot dan memantau sensor keamanan",
      "Menjawab pertanyaan pelanggan lewat suara",
      "Melaporkan hasil kerja kepada manajer toko"
    ]
  }
];

const capabilities: Capability[] = [
  {
    name: "Persepsi",
    summary:
      "Kemampuan memahami lingkungan melalui data (teks, suara, sensor).",
    example:
      "Model NLP mengenali maksud pengguna dari kalimat yang diketik atau diucapkan."
  },
  {
    name: "Penalaran",
    summary: "Menarik kesimpulan dan memilih strategi terbaik untuk tujuan.",
    example:
      "Large language model mem-breakdown masalah besar menjadi langkah kecil yang bisa dikerjakan."
  },
  {
    name: "Aksi",
    summary:
      "Melakukan tindakan nyata, baik berupa mengirim pesan digital maupun menggerakkan perangkat fisik.",
    example:
      "Bot mengirim email follow-up otomatis atau robot memindahkan barang di gudang."
  },
  {
    name: "Pembelajaran",
    summary:
      "Mengumpulkan feedback agar performa meningkat dari waktu ke waktu.",
    example:
      "Agent menyesuaikan pola jawabannya setelah pengguna memberi rating kurang puas."
  }
];

const agentTypes: AgentType[] = [
  {
    id: "task",
    label: "Task Agent",
    description:
      "Difokuskan menyelesaikan satu tujuan spesifik, misalnya menjadwalkan meeting atau menjawab FAQ."
  },
  {
    id: "assistant",
    label: "Assistant Agent",
    description:
      "Bersifat generalis, mendampingi pengguna di berbagai konteks, contohnya asisten pribadi yang menggabungkan email, kalender, dan catatan."
  },
  {
    id: "autonomous",
    label: "Autonomous Agent",
    description:
      "Dapat menginisiasi tindakan sendiri tanpa menunggu instruksi langsung karena sudah memahami tujuan bisnis yang lebih besar."
  }
];

export default function Home() {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(0);
  const [activeAgentType, setActiveAgentType] = useState(agentTypes[0].id);

  const selectedScenario = useMemo(
    () => scenarios[selectedScenarioIndex],
    [selectedScenarioIndex]
  );

  const activeAgentDescription = useMemo(
    () =>
      agentTypes.find((type) => type.id === activeAgentType)?.description ??
      agentTypes[0].description,
    [activeAgentType]
  );

  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <p className={styles.tagline}>Penjelasan Singkat</p>
        <h1 className={styles.heading}>Apa Itu AI Agent?</h1>
        <p className={styles.description}>
          AI agent adalah sistem kecerdasan buatan yang mampu memahami konteks,
          mengambil keputusan, dan melakukan tindakan secara mandiri untuk
          mencapai tujuan tertentu. Berbeda dari sekadar chatbot, AI agent dapat
          memantau lingkungan, menyusun rencana, mengeksekusi aksi, serta belajar
          dari hasilnya.
        </p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Komponen Inti</h2>
        <div className={styles.cardGrid}>
          {capabilities.map((capability) => (
            <article key={capability.name} className={styles.card}>
              <h3>{capability.name}</h3>
              <p>{capability.summary}</p>
              <p className={styles.cardHint}>
                Contoh: <span>{capability.example}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Jenis Agent</h2>
        <div className={styles.agentTabs}>
          {agentTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              className={`${styles.agentTab} ${
                activeAgentType === type.id ? styles.agentTabActive : ""
              }`}
              onClick={() => setActiveAgentType(type.id)}
            >
              {type.label}
            </button>
          ))}
        </div>
        <p className={styles.agentDescription}>{activeAgentDescription}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Contoh Skenario</h2>
        <div className={styles.scenarioSelector}>
          {scenarios.map(({ title }, index) => (
            <button
              key={title}
              type="button"
              className={`${styles.scenarioButton} ${
                selectedScenarioIndex === index
                  ? styles.scenarioButtonActive
                  : ""
              }`}
              onClick={() => setSelectedScenarioIndex(index)}
            >
              {title}
            </button>
          ))}
        </div>
        <article className={styles.scenarioCard}>
          <h3>{selectedScenario.title}</h3>
          <p>{selectedScenario.description}</p>
          <ol className={styles.flowList}>
            {selectedScenario.flow.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Kenapa Penting?</h2>
        <div className={styles.importanceGrid}>
          <div className={styles.importanceCard}>
            <h3>Skalabilitas</h3>
            <p>
              Agent dapat bekerja nonstop dan menangani banyak permintaan
              sekaligus, sehingga meningkatkan produktivitas tim.
            </p>
          </div>
          <div className={styles.importanceCard}>
            <h3>Pengambilan Keputusan Cepat</h3>
            <p>
              Dengan data real-time, agent mampu menilai situasi dan memberikan
              rekomendasi yang terukur.
            </p>
          </div>
          <div className={styles.importanceCard}>
            <h3>Pengalaman Pengguna Lebih Baik</h3>
            <p>
              Respons yang konsisten dan personal membantu pengguna merasa
              didampingi tanpa menunggu lama.
            </p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>
          Singkatnya, AI agent adalah gabungan kecerdasan, automasi, dan
          kemampuan belajar yang siap membantu manusia mencapai tujuan dengan
          lebih efisien.
        </p>
      </footer>
    </main>
  );
}
