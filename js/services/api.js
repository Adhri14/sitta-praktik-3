const requestData = async () => {
    const res = await fetch('../../data/dataBahanAjar.json');
    const data = await res.json();
    return data;
}

export const getUpbjj = async () => {
    const data = await requestData();
    return data.upbjjList;
}

export const getKategoriList = async () => {
    const data = await requestData();
    return data.kategoriList;
}

export const getStocks = async () => {
    const data = await requestData();
    return data.stok;
}

export const getTracking = async () => {
    const data = await requestData();
    return data.tracking;
}

export const getPaket = async () => {
    const data = await requestData();
    return data.paket;
}

export const getPengirimanList = async () => {
    const data = await requestData();
    return data.pengirimanList;
}