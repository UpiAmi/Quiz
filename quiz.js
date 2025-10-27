class bonus {
    gaji(persen){
        console.log()
    }  
}

class karyawanTetap extends bonus {
    gaji(gajiAwal, persen, nama){
        this.bonusGaji = gajiAwal * persen / 100
        this.gajiTotal = gajiAwal + this.bonusGaji
        console.log(`${nama} Karyawan tetap, gaji 8.000.000 mendapatkan bonus ${this.bonusGaji} sehingga gaji totalnya ${this.gajiTotal}`)
    }
}

class karyawanKontrak extends bonus {
    gaji(gajiAwal, persen, nama){
        this.bonusGaji = gajiAwal * persen / 100
        this.gajiTotal = gajiAwal + this.bonusGaji
        console.log(`${nama} Karyawan kontrak, gaji 6.000.000 mendapatkan bonus ${this.bonusGaji} sehingga gaji totalnya ${this.gajiTotal}`)
    }
}

const kontrak = new karyawanKontrak();
kontrak.gaji(6000000, 5, "Sita");
    
const tetap = new karyawanTetap();
tetap.gaji(8000000, 10, "Budi");
