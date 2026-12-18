# 02 · Market & Competitor Analysis

> Final untuk review Product Owner · Rev 0.2 · Belum disetujui, belum diimplementasikan atau diuji.

## Ruang lingkup bukti
Dokumen sumber 02 memuat reported desk research pada Jira Service Management, Freshservice, ServiceNow, Zendesk dan Celonis serta alternatif chat/spreadsheet. Tidak ada re-verification vendor, buyer interview, hands-on benchmark, TAM/SAM/SOM atau bukti harga dalam revisi ini. Jangan mengklaim fitur pesaing tersedia/tidak tersedia saat ini. Peta ini mendaftar apa yang perlu dibandingkan bila discovery disahkan.

| Segmen | Pekerjaan nyata yang perlu dibuktikan | Pengambil keputusan & risiko |
|---|---|---|
| Satu tim internal R&D/Infra | Mengurangi waktu penugasan dan salah rute, sambil menjaga satu sumber status. | Sponsor/Ops yang memiliki queue dan akses data; sistem eksisting bisa sudah cukup. Kandidat awal, bukan ICP teruji. |
| MSP | Routing antar queue/customer dengan isolasi dan bukti biaya. | Ops/contract owner; kebutuhan tenancy/integrasi/SLAs lebih berat. Tunda. |
| Enterprise internal | Auditable governance, IdP, security approval, data residency dan support. | CIO/Service Desk/Security; belum diketahui fit, procurement dan operational cost. |
| Support umum/komersial | Adoption, cost/receipt, willingness-to-pay. | Buyer, procurement, legal; out of MVP, channel/demand belum ada. |

## Pembanding untuk keputusan bukan daftar fitur
- **SOP manual** di tool yang sama: kurangi double-entry dan standardisasi alasan; ukur effort/reassign/time tanpa produk baru.
- **Rules deterministik atau fitur existing ITSM**: ukur equivalent secure routing, explainability, who approves, failure/manual fallback, export/exit, effort and cost of integration. Pesaing kategori berbeda, tidak diasumsikan sama: ITSM/support dibanding use case triage; process mining dibanding analitik operasional, bukan mengganti fungsi.
- **NEXORA sempit**: lakukan comparison manual vs assisted pada workflow/role/data intent yang sama. Kemenangan internal memerlukan manfaat bersih dan tidak melanggar guardrail; bukan bukti market fit atau harga yang dapat dibayar.

## Rencana validasi
Mandat G1 lebih dulu. Wawancara sponsor/reviewer/PIC/admin/Security per antrean; pilih sampel dan jendela mengikuti volume, tidak menggunakan angka sebagai target yang ditetapkan. Peta pain dan bottleneck, pisahkan processing/waiting, catat keberhasilan alternatif dan total cost termasuk dual-entry. Bandingkan bukti buyer, biaya switching dan support hanya bila PO membuka commercial discovery. Quote/lisensi/vendor features dan data policy diperiksa tersendiri; tidak ada order/akses pihak ketiga dari dokumen ini.

**No-go positioning:** tidak ada masalah berulang yang material, existing simpler menang, tidak ada izin/SoR, atau COGS/review tidak layak. **Batas:** tidak ada pernyataan unik bahwa lawan tidak punya human approval, audit, Telegram atau AI; lihat decision register G1/G2.

Acuan internal: Dokumen 04 adalah satu-satunya baseline **usulan** paket ini; Dokumen 00 (README), peta revisi dan RTM menjelaskan asal ID. Salinan konsep arsip dan PRD lokal rev 0.2 sebelumnya tetap historis; tidak ada approval tersirat.
