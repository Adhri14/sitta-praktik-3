import { DOTracking } from "./components/do-tracking.js";
import { ModalFormStock } from "./components/modal-form-stock.js";
import { TabCard } from "./components/tab-card.js";
import { getKategoriList, getStocks, getUpbjj } from "./services/api.js";

const { createApp } = Vue;

createApp({
    components: {
        'tab-card': TabCard,
        'modal-form-stock': ModalFormStock,
        'do-tracking': DOTracking,
    },
    data() {
        return {
            currentActive: 0,
            tabs: [
                {
                    label: 'Informasi Bahan Ajar',
                    icons: 'book-open'
                },
                {
                    label: 'Tracking Pengiriman',
                    icons: 'truck'
                },
            ],
            showModal: false,
            stok: [],
            upbjjList: [],
            kategoriList: [],
            filter: {
                upbjj: '',
                kategori: ''
            },
            sort: {
                field: 'judul',
                order: 'asc',
            },
            dataFitlerSort: [],
            isFilter: false,
            form: {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: '',
                qty: 0,
                safety: 0,
                catatanHTML: ''
            },
            isEdit: false,
        }
    },
    methods: {
        openModal() {
            this.showModal = true;
        },
        closeModal() {
            this.showModal = false;
            this.form = {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: '',
                qty: 0,
                safety: 0,
                catatanHTML: ''
            }
            this.isEdit = false;
        },
        saveData(item) {
            this.stok = [...this.stok, item];
            alert('Data berhasil ditambah!');
            this.closeModal();
            feather.replace();
        },
        editModal(item) {
            this.isEdit = true;
            this.openModal();
            this.form = { ...item };
        },
        editData(item) {
            const findDataBahanAjar = this.stok.find(e => e.kode === item.kode);
            if (!findDataBahanAjar) {
                alert('Data tidak ditemukan!');
                return;
            }
            Object.entries(item).map(([key, value]) => {
                findDataBahanAjar[key] = value;
            });
            alert('Data berhasil diubah!');
            this.isEdit = false;
            this.closeModal();
        },
        removeItem(item) {
            const stok = this.stok.filter(e => e.kode !== item.kode);
            const alert = confirm(`Apakah anda ingin menghapus stok ini ${item.kode} - ${item.judul}`);
            if (alert) {
                this.stok = stok;
            }
        },
        formatNumber(harga) {
            return new Intl.NumberFormat('id-ID').format(harga);
        },
        filterData() {
            this.isFilter = true;
            const filter = this.filter;
            const sort = this.sort;
            const data = this.stok;
            let tempArray = [];
            if (filter.upbjj || filter.kategori) {
                if (filter.upbjj && !filter.kategori) {
                    tempArray = data.filter(item => item.upbjj === filter.upbjj);
                }
                if (!filter.upbjj && filter.kategori) {
                    tempArray = data.filter(item => item.kategori === filter.kategori);
                }
                if (filter.upbjj && filter.kategori) {
                    tempArray = data.filter(item => item.kategori === filter.kategori && item.upbjj === filter.upbjj);
                }
            } else {
                tempArray = data;
            }
            if (sort.field && sort.order) {
                tempArray.sort((a, b) => {
                    if (sort.order === 'asc') {
                        return a[sort.field] - b[sort.field];
                    }
                    return b[sort.field] - a[sort.field];
                })
            }

            this.dataFitlerSort = tempArray;
        },
        resetFilterData() {
            this.isFilter = false;
            this.isEdit = false;
            this.dataFitlerSort = [];
            this.filter = {
                upbjj: '',
                kategori: ''
            }
            this.sort = {
                field: 'judul',
                order: 'asc',
            }
        }
    },
    async created() {
        const stocks = await getStocks();
        this.stok = stocks;

        const upbjjList = await getUpbjj();
        this.upbjjList = upbjjList;

        const kategoriList = await getKategoriList();
        this.kategoriList = kategoriList;
    }
}).mount('#app');