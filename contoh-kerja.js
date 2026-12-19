/* DewantoroLABS r10: contoh pekerjaan di beranda, form beli dengan pilihan sumber dana,
   unduh contoh dokumen, salin ringkasan, pasang layar utama. */
const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const $=id=>document.getElementById(id);
const PAKET_FORM={
  guru:{nama:'Paket Guru',harga:'Rp499.000',isi:'4 tool kelas: Perangkat Pembelajaran, Absensi Guru dan Siswa, Wali Kelas, Tabungan, ditambah Data dan perangkat. Tool Paket Sekolah dan Paket Akreditasi terkunci.',layanan:'Aktivasi terbimbing lewat WhatsApp, dukungan dan update 12 bulan pertama, garansi teknis 7 hari sejak aktivasi, invoice dan sertifikat lisensi.'},
  sekolah:{nama:'Paket Sekolah',harga:'Rp999.000',isi:'Termasuk Paket Guru, ditambah Administrasi TU, Laporan Dana BOS, Kepala Sekolah, Waka Kurikulum, Perpustakaan, Laboratorium, dan Sarpras. Total 11 tool. Tool akreditasi terkunci.',layanan:'Sesi pendampingan terjadwal 30 menit, dukungan dan update 12 bulan pertama, garansi teknis 7 hari sejak aktivasi, invoice, sertifikat lisensi, dan ringkasan untuk kepsek/komite/yayasan.'},
  akreditasi:{nama:'Paket Akreditasi',harga:'Rp1.499.000',isi:'Termasuk Paket Sekolah, ditambah delapan tool akreditasi, total 19 tool: Kesiapan Akreditasi, Indeks Bukti, Pemetaan Bukti ke 14 Butir, Penyusun DKA, Dokumen Utama dan Iklim, Persiapan Visitasi, Ekspor Paket Akreditasi, serta SPMI dan Tindak Lanjut. DKA berstatus draf, paket ekspor DRAFT INTERNAL, bukan jaminan lolos, tidak mengisi Sispena.',layanan:'Sesi tim terjadwal 60 menit, dukungan dan update 12 bulan pertama, garansi teknis 7 hari sejak aktivasi, invoice, sertifikat lisensi, dan ringkasan untuk kepsek/komite/yayasan.'}
};
const SELISIH={guru:{sekolah:'Rp500.000',akreditasi:'Rp1.000.000'},sekolah:{akreditasi:'Rp500.000'}};

/* Contoh pekerjaan: kwitansi contoh dicatat, saldo dan laporan periode berubah.
   Satu baris belum tercatat terlihat belum masuk saldo/laporan. Nomor bukti dobel ditolak.
   r21 ETL-13: satu dataset etalase. Angka yang sama tampil di beranda,
   contoh BKU, dan contoh laporan periode di contoh-dokumen.html:
   saldo awal Rp10.775.000, KW-001 ATK Rp150.000, KW-002 penerimaan
   Dana BOS Rp2.000.000, KW-004 perbaikan keran Rp250.000, saldo akhir
   Rp12.375.000. KW-003 konsumsi rapat Rp275.000 belum tercatat. */
const CONTOH_DATASET={
  saldoAwal:10775000,penerimaan:2000000,
  pengeluaran:[
    {bukti:'KW-001',tanggal:'02-12-2026',uraian:'ATK dan kertas',jumlah:150000,status:'tercatat'},
    {bukti:'KW-004',tanggal:'10-12-2026',uraian:'Perbaikan keran',jumlah:250000,status:'tercatat'}
  ],
  belum:{bukti:'KW-003',uraian:'Konsumsi rapat guru',jumlah:275000,status:'belum'}
};
function contohSaldoAwalHitung(){
  return CONTOH_DATASET.saldoAwal+CONTOH_DATASET.penerimaan-
    CONTOH_DATASET.pengeluaran.reduce((a,r)=>a+r.jumlah,0);
}
const contohAwal={saldo:contohSaldoAwalHitung(),spj:2,bukti:2};
let contoh={...contohAwal};
let contohRows=[...CONTOH_DATASET.pengeluaran.map(r=>({...r})),{...CONTOH_DATASET.belum}];
function renderContoh(){
  if(!$('contoh-saldo'))return;
  $('contoh-saldo').textContent=rp(contoh.saldo);
  $('contoh-spj').textContent=contoh.spj+' baris tercatat';
  $('contoh-bukti').textContent=contoh.bukti+' dari 14 butir ada buktinya';
  const draf=contohRows.filter(r=>r.status==='belum').length;
  const el=$('contoh-draf');if(el)el.textContent=draf+' baris belum tercatat, belum masuk saldo dan laporan';
}
function gambarBarisContoh(){
  const rows=$('contoh-rows');if(!rows)return;
  rows.innerHTML='';
  contohRows.forEach(r=>{
    const li=document.createElement('li');
    if(r.status==='belum')li.className='baris-draf';
    const kiri=document.createElement('span');kiri.className='baris-kiri';
    kiri.textContent=r.bukti+' · '+r.uraian+' ';
    const cap=document.createElement('b');cap.className='cap-status '+r.status;
    cap.textContent=r.status==='tercatat'?'TERCATAT':'BELUM TERCATAT';kiri.appendChild(cap);
    const kanan=document.createElement('span');kanan.textContent=rp(r.jumlah);
    li.appendChild(kiri);li.appendChild(kanan);rows.appendChild(li);
  });
}
if($('contoh-form'))$('contoh-form').addEventListener('submit',e=>{
  e.preventDefault();
  const jumlah=Number($('contoh-jumlah').value);
  const uraian=$('contoh-uraian').value.trim();
  const bukti=($('contoh-bukti-input').value||'').trim().toUpperCase();
  if(!uraian||!bukti||!Number.isFinite(jumlah)||jumlah<=0){$('contoh-msg').textContent='Isi nomor bukti dan uraian. Jumlah harus lebih dari nol.';return;}
  if(contohRows.some(r=>r.bukti.toLowerCase()===bukti.toLowerCase())){
    $('contoh-msg').textContent='Nomor bukti '+bukti+' sudah dipakai pada contoh ini, sehingga ditolak. Pada aplikasi, nomor bukti yang sama juga ditolak. Gunakan nomor lain.';
    return;
  }
  if(jumlah>contoh.saldo){$('contoh-msg').textContent='Jumlah lebih besar daripada saldo pada contoh, yaitu '+rp(contoh.saldo)+'. Kurangi jumlahnya.';return;}
  contoh.saldo-=jumlah;contoh.spj+=1;if(contoh.bukti<14)contoh.bukti+=1;
  contohRows.push({bukti,uraian,jumlah,status:'tercatat'});
  gambarBarisContoh();
  $('contoh-msg').textContent='Tercatat: '+bukti+' '+uraian+' '+rp(jumlah)+' masuk contoh, saldo berkurang, laporan periode bertambah satu baris. Baris KW-003 yang belum tercatat tetap belum masuk.';
  renderContoh();
});
if($('contoh-reset'))$('contoh-reset').addEventListener('click',()=>{
  contoh={...contohAwal};
  contohRows=[...CONTOH_DATASET.pengeluaran.map(r=>({...r})),{...CONTOH_DATASET.belum}];
  gambarBarisContoh();
  $('contoh-msg').textContent='Contoh dikembalikan ke catatan awal. Jangan masukkan data siswa atau transaksi asli ke contoh ini.';
  renderContoh();
});
if($('contoh-saldo')){gambarBarisContoh();renderContoh();}

/* Unduh contoh laporan periode dari baris tercatat. */
const unduhSpj=$('contoh-unduh-spj');
if(unduhSpj)unduhSpj.addEventListener('click',()=>{
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const finalRows=contohRows.filter(r=>r.status==='tercatat');
  const total=finalRows.reduce((a,r)=>a+r.jumlah,0);
  const rows=finalRows.map((r,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(r.tanggal||'-')+'</td><td>'+esc(r.bukti)+'</td><td>'+esc(r.uraian)+'</td><td style="text-align:right">'+rp(r.jumlah)+'</td></tr>').join('');
  const html='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Laporan pengeluaran periode</title><style>@page{size:8.5in 14in;margin:14mm 12mm}@page Section1{size:8.5in 14in;margin:14mm 12mm}div.Section1{page:Section1}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:6px;text-align:left;vertical-align:top}.ttd{display:flex;gap:40px}.ttd>div{flex:1}</style></head><body style="font-family:Calibri,Arial,sans-serif"><div class="Section1"><p style="font-size:9pt;color:#444">Kertas: Legal 8,5 x 14 inci, skala 100%. Baris instruksi ini hanya di berkas DOC contoh.</p><p style="text-align:center"><b>Nama sekolah Anda</b><br>Alamat sekolah Anda<br>NPSN ....................</p><h2 style="text-align:center">Laporan pengeluaran periode Desember 2026</h2><p>Contoh dari dataset etalase yang sama dengan contoh BKU: saldo awal '+rp(CONTOH_DATASET.saldoAwal)+', penerimaan Dana BOS KW-002 '+rp(CONTOH_DATASET.penerimaan)+'.</p><table border="1" cellspacing="0" cellpadding="6" width="100%"><tr><th>No</th><th>Tanggal</th><th>No. bukti</th><th>Uraian pengeluaran</th><th>Jumlah</th></tr>'+rows+'<tr><td colspan="4"><b>Total pengeluaran tercatat</b></td><td style="text-align:right"><b>'+rp(total)+'</b></td></tr><tr><td colspan="4">Saldo sesudah catatan ini</td><td style="text-align:right">'+rp(contoh.saldo)+'</td></tr></table><p>Baris KW-003 yang belum tercatat tidak masuk laporan. Di aplikasi aslinya laporan periode dibuat dari transaksi Laporan Dana BOS, lengkap kop sekolah, saldo awal, penerimaan, pengeluaran, saldo akhir, dan tanda tangan.</p><div class="ttd"><div>Mengetahui,<br>Kepala Sekolah<br><br><br><strong>........................</strong><br>NIP ........................</div><div>Kota Anda, 31 Desember 2026<br>Bendahara<br><br><br><strong>........................</strong><br>NIP ........................</div></div></div></body></html>';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+html],{type:'application/msword'}));a.download='laporan-periode-contoh-DewantoroLABS.doc';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  $('contoh-msg').textContent='Contoh laporan periode terunduh. Isinya baris tercatat yang tampil di contoh pekerjaan ini.';
});

/* Unduh / cetak contoh dokumen, invoice, sertifikat dari halamannya sendiri. */
const KERTAS_DOC={
  legal:{size:'8.5in 14in',margin:'14mm 12mm',label:'Legal 8,5 x 14 inci'},
  f4:{size:'215mm 330mm',margin:'14mm 12mm',label:'F4 215 x 330 mm'},
  'f4-land':{size:'330mm 215mm',margin:'12mm 10mm',label:'F4 mendatar 330 x 215 mm',landscape:true}
};
document.querySelectorAll('[data-unduh-contoh]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const sec=$(btn.dataset.unduhContoh);if(!sec)return;
    const judul=(sec.querySelector('h2')||{}).textContent||'Contoh DewantoroLABS';
    /* r20: DOC membawa ukuran kertas tiap lembar sebagai section Word
       terpisah (laporan vs BKP, invoice vs kwitansi tidak digabung
       tanpa page break) plus baris instruksi kertas di awal lembar. */
    let lembar=[...sec.querySelectorAll('.dok-lembar')];
    if(!lembar.length){
      const klon=sec.cloneNode(true);
      klon.querySelectorAll('button,.no-print,.tab-label,h2,.note').forEach(el=>el.remove());
      lembar=[klon];
    }
    const kertasAwal=KERTAS_DOC[lembar[0].dataset&&lembar[0].dataset.kertas]||KERTAS_DOC.f4;
    let gaya='@page{size:'+kertasAwal.size+';margin:'+kertasAwal.margin+'}'+
      'body{font-family:Calibri,Arial,sans-serif}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:6px;text-align:left;vertical-align:top}td.num,th.num{text-align:right}.ttd{display:flex;gap:40px}.ttd>div{flex:1}.kop{text-align:center;margin-bottom:14px}.kertas-instruksi{font-size:9pt;color:#444;border:1px dashed #888;padding:4px 8px}';
    const isi=lembar.map((el,i)=>{
      const k=KERTAS_DOC[el.dataset&&el.dataset.kertas]||KERTAS_DOC.f4;
      const label=(el.dataset&&el.dataset.kertasLabel)||k.label;
      gaya+='@page Section'+(i+1)+'{size:'+k.size+';margin:'+k.margin+
        (k.landscape?';mso-page-orientation:landscape':'')+'}'+
        'div.Section'+(i+1)+'{page:Section'+(i+1)+'}';
      const klon=el.cloneNode(true);
      klon.querySelectorAll('button,.no-print').forEach(x=>x.remove());
      return '<div class="Section'+(i+1)+'">'+
        '<p class="kertas-instruksi">Kertas: '+label+', skala 100%. Baris instruksi ini hanya di berkas DOC contoh.</p>'+
        klon.innerHTML+'</div>';
    }).join('<br clear="all" style="page-break-before:always">');
    const html='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>'+judul+'</title><style>'+gaya+'</style></head><body>'+isi+'</body></html>';
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+html],{type:'application/msword'}));
    a.download=btn.dataset.unduhContoh+'-DewantoroLABS.doc';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  });
});
document.querySelectorAll('[data-cetak-contoh]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.body.dataset.printContoh=btn.dataset.cetakContoh;
    const bersihkan=()=>{if(document.body.dataset.printContoh===btn.dataset.cetakContoh)delete document.body.dataset.printContoh;window.removeEventListener('afterprint',bersihkan);};
    window.addEventListener('afterprint',bersihkan);
    window.print();setTimeout(bersihkan,1000);
  });
});

/* Form beli: pilihan sumber dana field pertama, paket bisa terisi dari
   kartu paket atau panel terkunci (?paket=...&asal=...), ringkasan harga dan
   yang didapat tampil sebelum tombol WhatsApp. */
const qual=$('qual'),wa=$('wa-btn'),qmsg=$('qual-msg');
const params=new URLSearchParams(location.search);
const asalUpgrade=params.get('asal');
function paketTerpilih(){
  const sel=$('pesan-paket');
  const key=sel?sel.value:'sekolah';
  return PAKET_FORM[key]?key:'sekolah';
}
function perbaruiRingkasanForm(){
  const box=$('ringkasan-paket-form');if(!box)return;
  const key=paketTerpilih(),p=PAKET_FORM[key];
  const selisih=asalUpgrade&&SELISIH[asalUpgrade]&&SELISIH[asalUpgrade][key];
  box.innerHTML='<b>'+p.nama+' '+p.harga+'.</b> '
    +(selisih?('Naik paket dari '+PAKET_FORM[asalUpgrade].nama+': membayar selisih '+selisih+'. Aktivasi dan perangkat tambahan yang sudah dibeli tetap berlaku. '):'')
    +p.isi+' '+p.layanan
    +' Perangkat tambahan Rp149.000 per perangkat.';
}
function perbaruiWa(){
  perbaruiRingkasanForm();
  if(!qual||!wa)return;
  const key=paketTerpilih(),p=PAKET_FORM[key];
  const selisih=asalUpgrade&&SELISIH[asalUpgrade]&&SELISIH[asalUpgrade][key];
  if(qual.value==='bosp'){
    qmsg.textContent='Sumber dana yang diterima untuk pembelian: komite, yayasan, atau pribadi.';
    wa.href='#';wa.setAttribute('aria-disabled','true');return;
  }
  if(!qual.value){qmsg.textContent='Pilih sumber dana pembelian. Tombol WhatsApp aktif sesudah pilihan ini diisi.';wa.href='#';wa.setAttribute('aria-disabled','true');return;}
  const label=qual.options[qual.selectedIndex].text;
  qmsg.textContent='Pesan WhatsApp akan menyebut paket, harga, dan sumber dana: '+label+'.';
  const nm=($('pesan-nama')||{}).value||'',sk=($('pesan-sekolah')||{}).value||'';
  const siapa='Halo, saya '+(nm.trim()||'bendahara/guru')+(sk.trim()?' dari '+sk.trim():'')+'. ';
  const isiPesan=selisih
    ?('Saya ingin naik paket DewantoroLABS dari '+PAKET_FORM[asalUpgrade].nama+' ke '+p.nama+'. Selisih harganya '+selisih+', aktivasi dan perangkat tambahan yang sudah saya beli tetap berlaku. Sumber dana untuk naik paket: '+label+'.')
    :('Saya ingin membeli DewantoroLABS '+p.nama+' '+p.harga+'. Sumber dana pembelian: '+label+'.');
  wa.href='https://wa.me/6287787255806?text='+encodeURIComponent(siapa+isiPesan);
  wa.removeAttribute('aria-disabled');
}
(function isiAwalForm(){
  const sel=$('pesan-paket');
  const dariUrl=params.get('paket');
  if(sel&&dariUrl&&PAKET_FORM[dariUrl])sel.value=dariUrl;
  const note=$('asal-upgrade-note');
  if(note&&asalUpgrade&&PAKET_FORM[asalUpgrade]){
    const key=paketTerpilih();
    const selisih=SELISIH[asalUpgrade]&&SELISIH[asalUpgrade][key];
    note.hidden=false;
    note.textContent=selisih
      ?('Naik paket dari '+PAKET_FORM[asalUpgrade].nama+' ke '+PAKET_FORM[key].nama+': membayar selisih '+selisih+' saja. Aktivasi, perangkat tambahan, dan jatah lisensi lama tetap berlaku.')
      :('Paket asal Anda '+PAKET_FORM[asalUpgrade].nama+'. Pilih paket tujuan di bawah; upgrade membayar selisih harga paket.');
  }
  perbaruiWa();
})();
if(qual)qual.addEventListener('change',perbaruiWa);
if(wa)wa.addEventListener('click',e=>{if(wa.getAttribute('aria-disabled')==='true'){e.preventDefault();perbaruiWa();}});
['pesan-nama','pesan-sekolah','pesan-paket'].forEach(id=>{const el=$(id);if(el)el.addEventListener('input',perbaruiWa);if(el)el.addEventListener('change',perbaruiWa);});

/* Pasang di layar utama (bila browser menawarkannya). */
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;const b=$('install-btn');if(b)b.hidden=false;});
const installBtn=$('install-btn');
if(installBtn)installBtn.addEventListener('click',async()=>{
  if(!installPrompt){$('install-msg').textContent='Browser ini tidak menawarkan pasang otomatis. Pakai menunya: Pasang aplikasi, atau Tambah ke Layar Utama.';return;}
  installPrompt.prompt();const choice=await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true;
  $('install-msg').textContent=choice.outcome==='accepted'?'Terpasang. Buka dari ikon di layar utama, tetap pakai browser yang sama.':'Tidak jadi dipasang. Dibuka dari browser juga tetap bisa.';
});
window.addEventListener('appinstalled',()=>{const b=$('install-btn');if(b)b.hidden=true;const m=$('install-msg');if(m)m.textContent='Sudah terpasang di perangkat ini.';});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});

/* Salin ringkasan kepsek/komite/yayasan. */
const salin=$('salin-ringkasan');
if(salin)salin.addEventListener('click',async()=>{const t=$('ringkasan-teks').textContent.trim();try{await navigator.clipboard.writeText(t);$('salin-msg').textContent='Ringkasan tersalin. Tempel ringkasan itu ke WhatsApp atau dokumen rapat.';}catch(e){$('salin-msg').textContent='Browser menolak menyalin otomatis. Blok teks ringkasannya lalu salin manual.';}});

/* r21 ETL-14: ringkasan harga cetak untuk arsip bertanda tangan. */
const cetakRingkasan=$('cetak-ringkasan-arsip');
if(cetakRingkasan)cetakRingkasan.addEventListener('click',()=>{
  const tgl=$('ringkasan-arsip-tanggal');
  if(tgl)tgl.textContent=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
  document.body.dataset.printHarga='arsip';
  const bersihkan=()=>{if(document.body.dataset.printHarga==='arsip')delete document.body.dataset.printHarga;window.removeEventListener('afterprint',bersihkan);};
  window.addEventListener('afterprint',bersihkan);
  window.print();setTimeout(bersihkan,1000);
});

/* Tab isi aplikasi: tautan tab map membuka panelnya. */
function bukaTabDariHash(){const id=location.hash.slice(1);const el=id&&document.getElementById(id);if(el&&el.tagName==='DETAILS')el.open=true;}
window.addEventListener('hashchange',bukaTabDariHash);bukaTabDariHash();
