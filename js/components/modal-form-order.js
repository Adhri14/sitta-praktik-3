import { getPaket, getPengirimanList } from "../services/api.js";

export const ModalFormOrder = {
    props: ['showModal', 'modelValue', 'update:modelValue'],
    emits: ['close-modal', 'save-data'],
    data() {
        return {
            pengirimanList: [],
            paket: [],
            bahanAjar: [],
            showBahanAjar: false,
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
        }
    },
    methods: {
        closeModal() {
            this.$emit('close-modal');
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
        },
        saveData() {
            this.$emit('save-data', this.form);
        },
        getBahanAjar(item) {
            console.log('Mendapatkan bahan ajar untuk paket:', item);
            // Simulasi data bahan ajar berdasarkan paket
            const findPaket = this.paket.find(data => data.kode === item);
            if (findPaket) {
                this.bahanAjar = findPaket.isi;
                this.showBahanAjar = true;
            } else {
                this.bahanAjar = [];
                this.showBahanAjar = false;
            }
        },
        syncFromModelValue(item) {
            this.form = item;
        }
    },
    async created() {
        const pengirimanList = await getPengirimanList();
        this.pengirimanList = pengirimanList;

        const paket = await getPaket();
        this.paket = paket;
    },
    watch: {
        modelValue: function (newValue) {
            this.syncFromModelValue(newValue);
        }
    },
    template: `
        <div class="modal-overlay" v-show="showModal">
            <div class="modal">
                <div class="modal-header">
                    <h3>Tambah Order Baru</h3>
                    <button class="close-btn" @click="closeModal()">X</button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label>Nama</label>
                        <input type="text" :disabled="isEdit" v-model="form.nama">
                    </div>
                    <div class="form-group">
                        <label>NIM</label>
                        <input type="text" v-model="form.nim">
                    </div>
                    <div class="form-group">
                        <label>Ekspedisi</label>
                        <select v-model="form.ekspedisi">
                            <option value="">Pilih Ekspedisi</option>
                            <option v-for="(item, index) in pengirimanList" :key="item.kode" :value="item.kode">{{ item.nama }}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Paket</label>
                        <select v-model="form.paket" @change="getBahanAjar(form.paket)">
                            <option value="">Pilih Paket</option>
                            <option v-for="(item, index) in paket" :key="item.kode" :value="item.kode">{{ item.nama }}</option>
                        </select>
                    </div>
                    <div class="form-group" v-if="showBahanAjar">
                        <label>Bahan Ajar</label>
                        <select v-model="form.bahanAjar">
                            <option value="">Pilih Bahan Ajar</option>
                            <option v-for="(item, index) in bahanAjar" :key="index" :value="item">{{ item }}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Tanggal Kirim</label>
                        <input type="datetime-local" v-model="form.tanggalKirim">
                    </div>
                </div>

                <div class="modal-footer">
                    <button class="btn-cancel" @click="closeModal()">Batal</button>
                    <button class="btn-save" @click="saveData()">Simpan</button>
                </div>
            </div>
        </div>
    `
}