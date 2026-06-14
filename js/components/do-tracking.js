import { getPaket, getTracking } from "../services/api.js";
import { ModalFormOrder } from "./modal-form-order.js";

export const DOTracking = {
    components: {
        'modal-form-order': ModalFormOrder,
    },
    data() {
        return {
            tracking: null,
            showTracking: false,
            track: null,
            kode: '',
            form: {
                nim: "",
                nama: "",
                status: "Dalam Perjalanan",
                ekspedisi: "",
                tanggalKirim: '',
                // tanggalKirim: new Date().toISOString().split('T')[0],
                paket: "",
                total: 0,
                bahanAjar: '',
                perjalanan: [
                    { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                ]
            },
            showModal: false,
            showBahanAjar: false,
            bahanAjar: [],
            year: new Date().getFullYear(),
            paket: [],
        }
    },
    methods: {
        searchTracking() {
            console.log('cek tracking dengan nomor DO:', this.kode);
            console.log('cek tracking dengan nomor DO:', this.tracking);
            const doNumber = this.kode.trim();
            const findTracking = this.tracking.find(item => item[doNumber]);
            if (doNumber && findTracking) {
                this.track = findTracking[doNumber];
                this.showTracking = true;
                console.log('Tracking ditemukan:', this.track);
                setTimeout(() => {
                    feather.replace();
                }, 500);
            } else {
                alert("Nomor DO tidak ditemukan. Pastikan nomor DO benar.");
                this.showTracking = false;
                this.track = null;
                this.kode = '';
            }
        },
        sequenceNumberDO() {
            // const lastDO = Object.keys(this.tracking).reverse()[0];
            const lastDO = this.tracking.reverse()[0];
            console.log('cek last : ', lastDO);
            const keys = Object.keys(lastDO)[0];
            const lastYear = lastDO ? parseInt(keys.split('-')[0].substring(2)) : null;
            console.log('Last DO:', keys, 'Last Year:', lastYear, 'Current Year:', this.year);
            if (lastYear !== this.year) {
                return `DO${this.year}-0001`;
            }
            const lastNumber = keys ? parseInt(keys.split('-')[1]) : 0;
            return `DO${this.year}-${(lastNumber + 1).toString().padStart(4, '0')}`;
        },
        saveData(item) {
            this.form = { ...item };
            const newDO = this.sequenceNumberDO();
            // this.tracking[newDO] = { ...this.form, nomorDO: newDO };
            const findPaket = this.paket.find(data => data.kode === this.form.paket);
            if (findPaket) {
                this.form.total = findPaket.harga;
            } else {
                this.form.total = 0;
            }
            this.tracking.push({
                [newDO]: {
                    nomorDO: newDO,
                    nim: this.form.nim,
                    nama: this.form.nama,
                    status: this.form.status,
                    ekspedisi: this.form.ekspedisi,
                    tanggalKirim: this.form.tanggalKirim.split('T').join(' '),
                    paket: this.form.paket,
                    total: this.form.total,
                    bahanAjar: this.form.bahanAjar,
                    perjalanan: [
                        { waktu: new Date().toISOString().split('T').join(' '), keterangan: "Penerimaan di Loket: TANGSEL" },
                    ]
                }
            });
            // this.tracking[newDO] = {
            //     nomorDO: newDO,
            //     nim: this.form.nim,
            //     nama: this.form.nama,
            //     status: this.form.status,
            //     ekspedisi: this.form.ekspedisi,
            //     tanggalKirim: this.form.tanggalKirim.split('T').join(' '),
            //     paket: this.form.paket,
            //     total: this.form.total,
            //     bahanAjar: this.form.bahanAjar,
            //     perjalanan: [
            //         { waktu: new Date().toISOString().split('T').join(' '), keterangan: "Penerimaan di Loket: TANGSEL" },
            //     ]
            // }
            console.log('Data form yang disimpan:', this.tracking);
            console.log('Data yang akan disimpan:', this.tracking[newDO]);
            this.closeModal();
            alert(`Data berhasil disimpan dengan nomor DO: ${newDO}`);
        },
        openModal() {
            this.showModal = true;
        },
        closeModal() {
            this.showModal = false;
            this.showTracking = false;
            this.kode = '';
            this.form = {
                nim: "",
                nama: "",
                status: "Dalam Perjalanan",
                ekspedisi: "",
                tanggalKirim: '',
                // tanggalKirim: new Date().toISOString().split('T')[0],
                paket: "",
                total: 0,
                bahanAjar: '',
                perjalanan: [
                    { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                ]
            };
            this.track = null;
        },
        handleKeyboardEvent(event) {
            if (event.key === 'Escape') {
                this.closeModal();
            }
        }
    },

    mounted() {
        window.addEventListener('keydown', this.handleKeyboardEvent);
    },

    unMounted() {
        window.removeEventListener('keydown', this.handleKeyboardEvent);
    },

    async created() {
        const tracking = await getTracking();
        this.tracking = tracking;

        const paket = await getPaket();
        this.paket = paket;
    },

    template: `
        <div>
            <div class="wrapper-track">
                <form @submit.prevent="searchTracking" class="input-group">
                    <div class="input-base">
                        <i data-feather="search"></i>
                        <input type="text" placeholder="Tracking Pengiriman Barang" v-model="kode">
                    </div>
                    <button type="submit">Cari</button>
                </form>
                <button type="button" class="add-tracking" @:click="openModal()">
                    Tambah Order Baru
                </button>
            </div>
            <div class="tracking-card" v-if="showTracking">
                <div class="tracking-header">
                    <h3>Nomor DO:{{ track?.nomorDO || '' }}</h3>
                    <span class="status">{{track?.status || ''}}</span>
                </div>
                <div class="tracking-info">
                    <div class="info-item">
                        <i data-feather="user"></i>
                        <span>{{track?.nama || ''}}</span>
                    </div>
                    <div class="info-item">
                        <i data-feather="truck"></i>
                        <span>{{track?.ekspedisi || ''}}</span>
                    </div>
                    <div class="info-item">
                        <i data-feather="calendar"></i>
                        <span>{{track?.tanggalKirim || ''}}</span>
                    </div>
                    <div class="info-item">
                        <i data-feather="package"></i>
                        <span>{{track?.paket || ''}}</span>
                    </div>
                    <div class="info-item">
                        <i data-feather="credit-card"></i>
                        <span>{{track?.total || 0}}</span>
                    </div>
                </div><div class="timeline">
                <div class="timeline-item" v-for="(item, index) in track?.perjalanan || []" :key="index">
                        <div class="timeline-dot"></div>
                        <div class="timeline-content">
                            <span class="time">{{ item.waktu }}</span>
                            <p class="desc">{{ item.keterangan }}</p>
                        </div>
                    </div>
                </div>
            </div>
            <modal-form-order :show-modal="showModal" @save-data="saveData" @close-modal="closeModal" v-model="form"></modal-form-order>
        </div>
    `
}