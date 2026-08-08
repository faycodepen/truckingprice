// Complete 2026 Trucking Prices Dataset (Sangu Sopir excluded)
const TRUCKING_PRICELIST = [
  { id: "aloha_sidoarjo", name: "Aloha Sidoarjo", cont20: 900000, cont40: null },
  { id: "buduran", name: "Buduran", cont20: 900000, cont40: null },
  { id: "gedangan", name: "Gedangan", cont20: 1150000, cont40: null },
  { id: "bambe_driyorejo_gresik_1", name: "Bambe Driyorejo Gresik (900k)", cont20: 1000000, cont40: null },
  { id: "sumput_driyorejo_gresik", name: "Sumput Driyorejo Gresik", cont20: 1150000, cont40: null },
  { id: "sedayu_gresik", name: "Sedayu Gresik", cont20: 1500000, cont40: null },
  { id: "bangil_pasuruan", name: "Bangil Pasuruan", cont20: 1500000, cont40: null },
  { id: "betro_sedati", name: "Betro Sedati", cont20: 1100000, cont40: null },
  { id: "benowo_gresik_1", name: "Benowo Gresik (950k)", cont20: 950000, cont40: null },
  { id: "pakal_benowo_1", name: "Pakal Benowo (1m)", cont20: 1000000, cont40: null },
  { id: "sukorejo_gresik", name: "Sukorejo Gresik (Komplek Maspion)", cont20: 1000000, cont40: null },
  { id: "beji_pasuruan_1", name: "Beji Pasuruan", cont20: 1300000, cont40: null },
  { id: "blitar", name: "Blitar", cont20: 3500000, cont40: null },
  { id: "ponggok_blitar", name: "Ponggok Blitar", cont20: 3700000, cont40: null },
  { id: "rejotangan", name: "Rejotangan", cont20: 4000000, cont40: null },
  { id: "kediri", name: "Kediri", cont20: 3400000, cont40: null },
  { id: "nganjuk", name: "Nganjuk", cont20: 2800000, cont40: null },
  { id: "lingkar_timur_sidoarjo", name: "Lingkar Timur Sidoarjo", cont20: 1100000, cont40: null },
  { id: "sidoarjo_kota", name: "Sidoarjo Kota", cont20: 1300000, cont40: null },
  { id: "raya_tarik_mojokerto", name: "Raya Tarik Mojokerto", cont20: 1500000, cont40: null },
  { id: "ngoro_mojokerto_1", name: "Ngoro Mojokerto", cont20: 1400000, cont40: null },
  { id: "pier_pasuruan", name: "PIER Pasuruan", cont20: 1400000, cont40: null },
  { id: "manyar_gresik", name: "Manyar Gresik", cont20: 1150000, cont40: null },
  { id: "pergudangan_karimun_manyar", name: "Pergudangan Karimun Manyar", cont20: 1100000, cont40: null },
  { id: "veteran_gresik", name: "Veteran Gresik", cont20: 1100000, cont40: null },
  { id: "darmo_sugondo_gresik", name: "Darmo Sugondo Gresik", cont20: 1100000, cont40: null },
  { id: "ujung_pangkah_gresik", name: "Ujung Pangkah Gresik", cont20: 1800000, cont40: null },
  { id: "sembayat_gresik", name: "Sembayat Gresik", cont20: 1300000, cont40: null },
  { id: "bambe_driyorejo_gresik_2", name: "Bambe Driyorejo Gresik (1.2m)", cont20: 1200000, cont40: null },
  { id: "wringin_anom_gresik", name: "Wringin Anom Gresik", cont20: 1150000, cont40: null },
  { id: "panceng_tuban", name: "Panceng Tuban", cont20: 1600000, cont40: null },
  { id: "margomulyo", name: "Margomulyo", cont20: 700000, cont40: null },
  { id: "gempol_pasuruan", name: "Gempol Pasuruan", cont20: 1300000, cont40: null },
  { id: "kletek", name: "Kletek", cont20: 900000, cont40: null },
  { id: "balongbendo", name: "Balongbendo", cont20: 1200000, cont40: null },
  { id: "kemiri_sewu", name: "Kemiri Sewu", cont20: 1400000, cont40: null },
  { id: "gresik_tl", name: "Gresik - TL", cont20: 900000, cont40: null },
  { id: "rungkut_industri", name: "Rungkut / Industri", cont20: 1200000, cont40: null },
  { id: "sedati_sidoarjo", name: "Sedati Sidoarjo", cont20: 1100000, cont40: null },
  { id: "kalianak", name: "Kalianak", cont20: 700000, cont40: null },
  { id: "tanjung_sari", name: "Tanjung Sari", cont20: 750000, cont40: null },
  { id: "wonoayu_sidoarjo", name: "Wonoayu Sidoarjo", cont20: 1200000, cont40: null },
  { id: "mojosari_mojokerto", name: "Mojosari Mojokerto", cont20: 1400000, cont40: null },
  { id: "mojowarno_jombang", name: "Mojowarno Jombang", cont20: 2100000, cont40: null },
  { id: "manukan", name: "Manukan", cont20: 850000, cont40: null },
  { id: "pulungan", name: "Pulungan", cont20: 1500000, cont40: null },
  { id: "benowo_gresik_2", name: "Benowo Gresik (900k)", cont20: 900000, cont40: null },
  { id: "cerme_gresik", name: "Cerme Gresik", cont20: 1100000, cont40: null },
  { id: "kebomas_gresik", name: "Kebomas Gresik", cont20: 900000, cont40: null },
  { id: "legundi", name: "Legundi", cont20: 1100000, cont40: null },
  { id: "osowilangun_gresik", name: "Osowilangun Gresik", cont20: 800000, cont40: null },
  { id: "romokalisari_gresik", name: "Romokalisari Gresik", cont20: 850000, cont40: null },
  { id: "mayjend_sungkono_gresik", name: "Mayjend Sungkono Gresik", cont20: 1100000, cont40: null },
  { id: "waru_gunung_gresik", name: "Waru Gunung Gresik", cont20: 900000, cont40: null },
  { id: "menganti_gresik", name: "Menganti Gresik", cont20: 1000000, cont40: null },
  { id: "bypass_krian", name: "Bypass Krian", cont20: 1100000, cont40: null },
  { id: "paserpan_kejayan_pasuruan", name: "Paserpan / Kejayan Pasuruan", cont20: 1800000, cont40: null },
  { id: "tongas_probolinggo", name: "Tongas Probolinggo", cont20: 2000000, cont40: null },
  { id: "probolinggo_kota", name: "Probolinggo Kota", cont20: 2400000, cont40: null },
  { id: "purwosari_pasuruan", name: "Purwosari Pasuruan", cont20: 1900000, cont40: null },
  { id: "lumajang", name: "Lumajang", cont20: 3500000, cont40: null },
  { id: "prambon_sidoarjo", name: "Prambon Sidoarjo", cont20: 1400000, cont40: null },
  { id: "kejayan_pasuruan", name: "Kejayan Pasuruan", cont20: 1700000, cont40: null },
  { id: "mojokerto_kota", name: "Mojokerto Kota", cont20: 1400000, cont40: null },
  { id: "rembang_pasuruan", name: "Rembang Pasuruan", cont20: 1400000, cont40: null },
  { id: "bondowoso", name: "Bondowoso", cont20: 4200000, cont40: null },
  { id: "situbondo", name: "Situbondo", cont20: 4000000, cont40: null },
  { id: "krembung_pasuruan", name: "Krembung Pasuruan", cont20: 1150000, cont40: null },
  { id: "beji_pasuruan_2", name: "Beji Pasuruan", cont20: 1300000, cont40: null },
  { id: "pasuruan_kota_1", name: "Pasuruan Kota", cont20: 1600000, cont40: null },
  { id: "malang", name: "Malang", cont20: 2700000, cont40: null },
  { id: "gunung_gangsir_pasuruan", name: "Gunung Gangsir Pasuruan", cont20: 1200000, cont40: null },
  { id: "pasuruan_kota_2", name: "Pasuruan KOTA", cont20: 1600000, cont40: null },
  { id: "kraton_pasuruan", name: "Kraton Pasuruan", cont20: 1400000, cont40: null },
  { id: "ngoro_mojokerto_2", name: "Ngoro Mojokerto", cont20: 1400000, cont40: null },
  { id: "pungging_mojokerto", name: "Pungging Mojokerto", cont20: 1400000, cont40: null },
  { id: "sragen_jateng", name: "Sragen Jateng", cont20: 4500000, cont40: null },
  { id: "banyuwangi", name: "Banyuwangi", cont20: 4800000, cont40: null },
  { id: "deket_lamongan", name: "Deket Lamongan", cont20: 1500000, cont40: null },
  { id: "shorebase_lamongan", name: "Shorebase Lamongan", cont20: 1800000, cont40: null },
  { id: "pamekasan", name: "Pamekasan", cont20: 3400000, cont40: null },
  { id: "campur_darat_tulungagung", name: "Campur Darat Tulungagung", cont20: 3400000, cont40: null },
  { id: "madiun", name: "Madiun", cont20: 3700000, cont40: null },
  { id: "haida_pasuruan", name: "Haida Pasuruan", cont20: 1400000, cont40: null },
  { id: "mojokopek_rembang_pasuruan", name: "Mojokopek Kec Rembang Pasuruan", cont20: 1700000, cont40: null },
  { id: "greges", name: "Greges", cont20: 750000, cont40: null },
  { id: "jiipe_gresik", name: "JIIPE Gresik", cont20: 1200000, cont40: null },
  { id: "kebon_agung", name: "Kebon Agung", cont20: 2500000, cont40: null },
  { id: "pakal_benowo_2", name: "Pakal Benowo (1.1m)", cont20: 1100000, cont40: null }
];

const destinationSelect = document.getElementById('destination');
const containerTypeSelect = document.getElementById('containerType');
const quantityInput = document.getElementById('quantity');
const estimateBtn = document.getElementById('estimateBtn');
const resetBtn = document.getElementById('reset');
const routeChip = document.getElementById('routeChip');

const destVal = document.getElementById('destVal');
const specVal = document.getElementById('specVal');
const unitRateVal = document.getElementById('unitRateVal');
const totalVal = document.getElementById('totalVal');

function formatIDR(amount) {
  return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

function populateDestinations() {
  destinationSelect.innerHTML = '';
  TRUCKING_PRICELIST.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.textContent = item.name;
    destinationSelect.appendChild(opt);
  });
}

function updateRouteChip() {
  const selectedObj = TRUCKING_PRICELIST.find(item => item.id === destinationSelect.value);
  if (selectedObj) {
    routeChip.textContent = `Tanjung Perak / Surabaya → ${selectedObj.name}`;
  }
}

function calculateEstimate() {
  const selectedId = destinationSelect.value;
  const item = TRUCKING_PRICELIST.find(i => i.id === selectedId);
  const containerType = containerTypeSelect.value;
  const qty = parseInt(quantityInput.value) || 1;

  if (!item) return;

  let unitRate = item[containerType];
  const containerTypeName = containerType === 'cont20' ? "20' Container" : "40' Container";

  destVal.textContent = item.name;
  specVal.textContent = `${qty} x ${containerTypeName}`;

  if (unitRate === null || unitRate === undefined) {
    unitRateVal.textContent = "Rate N/A";
    totalVal.textContent = "Quote Upon Request";
  } else {
    const total = unitRate * qty;
    unitRateVal.textContent = formatIDR(unitRate);
    totalVal.textContent = formatIDR(total);
  }

  updateRouteChip();
}

destinationSelect.addEventListener('change', updateRouteChip);
estimateBtn.addEventListener('click', calculateEstimate);

resetBtn.addEventListener('click', () => {
  destinationSelect.selectedIndex = 0;
  containerTypeSelect.value = 'cont20';
  quantityInput.value = '1';
  destVal.textContent = 'Aloha Sidoarjo';
  specVal.textContent = "1 x 20' Container";
  unitRateVal.textContent = '-';
  totalVal.textContent = '-';
  updateRouteChip();
});

populateDestinations();
updateRouteChip();