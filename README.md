# 🌌 Açık Bilim — Türkiye'nin Ücretsiz, Etkileşimli Bilim Ana Portalı

[![Canlı Portal](https://img.shields.io/badge/Canlı_Portal-GitHub_Pages-2563eb?style=for-the-badge&logo=github)](https://methehan.github.io/acik-bilim/)
[![Platformlar](https://img.shields.io/badge/Platform-4_Bilim_Dalı-0ca678?style=for-the-badge)](https://methehan.github.io/acik-bilim/)
[![Ünite & Ders](https://img.shields.io/badge/Müfredat-100_Ünite_·_303_Ders-7048e8?style=for-the-badge)](https://methehan.github.io/acik-bilim/kesfet/)
[![Simülasyon](https://img.shields.io/badge/Laboratuvar-303_Canvas_Sim-e64980?style=for-the-badge)](https://methehan.github.io/acik-bilim/kesfet/)
[![Lisans: MIT](https://img.shields.io/badge/Lisans-MIT-f59f00?style=for-the-badge)](LICENSE)

> **Açık Fizik, Açık Kimya, Açık Matematik ve Açık Biyoloji'yi tek çatı altında birleştiren açık kaynaklı ana portal.**

🔗 **Canlı Portal:** **[https://methehan.github.io/acik-bilim/](https://methehan.github.io/acik-bilim/)**

---

## 🌐 Ekosistemdeki 4 Kardeş Platform

| Platform | Ünite | Derin Ders | Canvas Simülasyon | SAT Soru Üreticisi | Canlı Adres |
| :--- | :---: | :---: | :---: | :---: | :--- |
| ⚡ **Açık Fizik** | 25 | 78 | 78 | 75 | [methehan.github.io/acik-fizik](https://methehan.github.io/acik-fizik/) |
| 🧪 **Açık Kimya** | 25 | 75 | 75 | 75 | [methehan.github.io/acik-kimya](https://methehan.github.io/acik-kimya/) |
| 📐 **Açık Matematik** | 25 | 75 | 75 | 75 | [methehan.github.io/acik-matematik](https://methehan.github.io/acik-matematik/) |
| 🧬 **Açık Biyoloji** | 25 | 75 | 75 | 75 | [methehan.github.io/acik-biyoloji](https://methehan.github.io/acik-biyoloji/) |
| **TOPLAM** | **100** | **303** | **303** | **300** | **[Açık Bilim Portalı](https://methehan.github.io/acik-bilim/)** |

---

## ✨ Portalın Özellikleri

- **🌌 Etkileşimli Yörünge Hero Canvas'ı:** 4 bilim dalının canlı yörünge görselleştirmesi (tıklanabilir düğümler, açık/koyu tema uyumlu).
- **🔍 4 Platformda Evrensel Arama (`Ctrl + K` / `/`):** 100 ünite, 303 ders ve 303 simülasyon (toplam 706 kayıt) içinde tek kutudan anında arama.
- **📊 Canlı Birleşik İlerleme Paneli:** 4 platform aynı origin'i (`methehan.github.io`) paylaştığı için tamamladığın dersler (`303` üzerinden), günlük serin ve en yüksek SAT puanın portalda otomatik birleşir.
- **🗺️ 100 Ünite & 303 Simülasyon Keşif Merkezi (`/kesfet`):** Disiplin filtreli ve canlı aramalı tam katalog.
- **🎯 TYT / AYT / Üniversite Çalışma Rotaları (`/yol-haritasi`):** Seviyeye göre rehberli yol haritaları ve 4 SAT sınav merkezine tek tık erişim.

---

## 🌍 İleride Özel Alan Adı (Custom Domain) Bağlamak

Bu portal, ileride özel bir alan adı (ör. `acikbilim.org` veya `acikbilim.com`) aldığında **tek adımda geçiş** yapabilecek şekilde tasarlandı:

1. Alan adı DNS ayarlarından GitHub Pages A/CNAME kayıtlarını yönlendir.
2. `public/CNAME` dosyasına alan adını yaz (ör. `acikbilim.org`).
3. `.github/workflows/deploy.yml` içindeki build adımına şu iki ortam değişkenini ekle:
   ```yaml
   env:
     SITE_URL: https://acikbilim.org
     PUBLIC_BASE: /
   ```
   *(İstersen 4 kardeş platformu da `fizik.acikbilim.org`, `kimya.acikbilim.org`, `matematik.acikbilim.org`, `biyoloji.acikbilim.org` alt alan adlarına aynı şekilde bağlayabilirsin!)*

---

## 🚀 Yerel Kurulum

```bash
git clone https://github.com/MeTheHan/acik-bilim.git
cd acik-bilim
npm install
npm run dev
```

Tarayıcıda `http://localhost:4321/acik-bilim/` adresini aç.

## 📄 Lisans

MIT Lisansı ile tamamen özgür ve açık kaynaktır.
