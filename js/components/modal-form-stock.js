import { getKategoriList, getUpbjj } from "../services/api.js";

export const ModalFormStock = {
    props: ['showModal', 'isEdit', 'modelValue'],
    emits: ['close-modal', 'edit-data', 'save-data', 'update:modelValue'],
    data() {
        return {
            kategoriList: [],
            upbjjList: [],
            quill: null,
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
        }
    },
    methods: {
        closeModal() {
            this.$emit('close-modal');
        },
        editData() {
            this.$emit('edit-data', this.form);
        },
        saveData() {
            this.$emit('save-data', this.form);
        },
        syncFromModelValue(val) {
            if (val) {
                this.form = { ...val };
                if (this.quill) {
                    this.quill.root.innerHTML = val.catatanHTML || '';
                }
            }
        }
    },
    mounted() {
        this.quill = new Quill('#editor', {
            theme: 'snow',
        });

        this.quill.root.innerHTML = this.form.catatanHTML;

        this.quill.on('text-change', () => {
            this.form.catatanHTML = this.quill.root.innerHTML;
        });
    },
    watch: {
        "form.catatanHTML": function (newValue) {
            if (this.quill.root.innerHTML !== newValue) {
                this.quill.root.innerHTML = newValue;
            }
        },
        modelValue: function (newValue) {
            this.syncFromModelValue(newValue);
        }
    },
    async created() {
        const upbjjList = await getUpbjj();
        this.upbjjList = upbjjList;

        const kategoriList = await getKategoriList();
        this.kategoriList = kategoriList;
    },
    template: `
        <div class="modal-overlay" v-show="showModal">
            <div class="modal">
                <div class="modal-header">
                    <h3>{{ isEdit ? 'Edit' : 'Tambah' }} Bahan Ajar</h3>
                    <button class="close-btn" @click="closeModal()">X</button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label>Kode Barang</label>
                        <input type="text" :disabled="isEdit" v-model="form.kode">
                    </div>
                    <div class="form-group">
                        <label>Nama Barang</label>
                        <input type="text" v-model="form.judul">
                    </div>
                    <div class="form-group">
                        <label>Kategori Mata Kuliah</label>
                        <select v-model="form.kategori">
                            <option value="">Pilih Kategori Mata Kuliah</option>
                            <option v-for="(item, index) in kategoriList" :key="index" :value="item">{{ item }}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>UT-Daerah</label>
                        <select v-model="form.upbjj">
                            <option value="">Pilih UT-Daerah</option>
                            <option v-for="(item, index) in upbjjList" :key="index" :value="item">{{ item }}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Lokasi Rak</label>
                        <input type="text" v-model="form.lokasiRak">
                    </div>
                    <div class="form-group">
                        <label>Harga Barang</label>
                        <input type="text" v-model="form.harga">
                    </div>
                    <div class="form-group">
                        <label>Stock Bahan Ajar</label>
                        <input type="text" v-model="form.qty">
                    </div>
                    <div class="form-group">
                        <label>Safety Stock Bahan Ajar</label>
                        <input type="number" v-model="form.safety">
                    </div>
                    <div class="form-group">
                        <label>Catatan</label>
                        <div id="editor"></div>
                        <div style="display: none;" v-html="form.catatanHTML"></div>
                    </div>
                </div>

                <div class="modal-footer">
                    <button class="btn-cancel" @click="closeModal()">Batal</button>
                    <button class="btn-save" @click="isEdit ? editData() : saveData()">Simpan</button>
                </div>
            </div>
        </div>
    `
}