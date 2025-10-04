Ext.define("TDK.EXIM_AW.atemp_dokumen.Catemp_dokumen", {
  extend: "Ext.app.ViewController",
  alias: "controller.Catemp_dokumen",
  init: function (view) {
    this.control({
      //
    });
    this.listen({
      store: {},
    });
    this.var_global = {
      jwt: localStorage.getItem("ST_NJC_JWT"),
    };
    this.var_definition = {};
    this.renderpage();
  },
  formatqty: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  formatAmount: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  formatDate: function (value) {
    var text = moment(value).format("YYYY-MM-DD");
    return text;
  },
  renderpage: function () {
    try {
      this.nafterrender();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  nafterrender: function (cmp) {
    try {
      var me = this.getView();
      var vdt = me.nvdata;
      var FRM = me.query("form")[0];

      // pengisian pengangkut
      //==================================================
      var GRIDpengangkut = me.query("grid[pid=GRIDpengangkut]")[0];
      GRIDpengangkut.getStore().on("beforeload", function (store, operation, eOpts) {
        try {
          operation.setParams({
            method: "read_pengangkut",
            vdata: Ext.encode(vdt),
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      });

      // pengisian kontainer
      //==================================================
      var GRIDkontainer = me.query("grid[pid=GRIDkontainer]")[0];
      GRIDkontainer.getStore().on("beforeload", function (store, operation, eOpts) {
        try {
          operation.setParams({
            method: "read_kontainer",
            vdata: Ext.encode(vdt),
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      });

      // pengisian kemasan
      //==================================================
      var GRIDkemasan = me.query("grid[pid=GRIDkemasan]")[0];
      GRIDkemasan.getStore().on("beforeload", function (store, operation, eOpts) {
        try {
          operation.setParams({
            method: "read_kemasan",
            vdata: Ext.encode(vdt),
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      });

      // pengisian entitas
      //==================================================
      var GRIDentitas = me.query("grid[pid=GRIDentitas]")[0];
      GRIDentitas.getStore().on("beforeload", function (store, operation, eOpts) {
        try {
          operation.setParams({
            method: "read_entitas",
            vdata: Ext.encode(vdt),
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      });

      // pengisian jaminan
      //==================================================
      var GRIDjaminan = me.query("grid[pid=GRIDjaminan]")[0];
      GRIDjaminan.getStore().on("beforeload", function (store, operation, eOpts) {
        try {
          operation.setParams({
            method: "read_jaminan",
            vdata: Ext.encode(vdt),
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      });

      // pengisian dokumen
      //==================================================
      var GRIDdokumen = me.query("grid[pid=GRIDdokumen]")[0];
      GRIDdokumen.getStore().on("beforeload", function (store, operation, eOpts) {
        try {
          operation.setParams({
            method: "read_dokumen",
            vdata: Ext.encode(vdt),
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      });

      // pengisian pungutan
      //==================================================
      var GRIDpungutan = me.query("grid[pid=GRIDpungutan]")[0];
      GRIDpungutan.getStore().on("beforeload", function (store, operation, eOpts) {
        try {
          operation.setParams({
            method: "read_pungutan",
            vdata: Ext.encode(vdt),
          });
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      });
      var params = Ext.encode({
        method: "process_edit",
        module: "LOAD_DATA",
        VNOMORAJU: vdt.NOMOR_AJU,
        VMODESOURCE: vdt.MODE_SOURCE,
        VKODEDOKUMENPABEAN: vdt.KODE_DOKUMEN_PABEAN,
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
      hasil.then(function (content) {
        var val = Ext.decode(content, true)[0];
        if (val.success === "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
          // pengisian header
          //==================================================
          if (val.B_HEADER !== null) {
            var B_HEADER = Ext.decode(val.B_HEADER, true)[0];
            FRM.getForm().setValues({
              ID: B_HEADER.ID,
              NOMOR_AJU: B_HEADER.NOMOR_AJU,
              KODE_PEL_MUAT: B_HEADER.KODE_PEL_MUAT,
              KODE_PEL_BONGKAR: B_HEADER.KODE_PEL_BONGKAR,
              KODE_PEL_TRANSIT: B_HEADER.KODE_PEL_TRANSIT,
              KODE_KANTOR_BONGKAR: B_HEADER.KODE_KANTOR_BONGKAR,
              KODE_KANTOR: B_HEADER.KODE_KANTOR,
              ASAL_DATA: B_HEADER.ASAL_DATA,
              NIK: B_HEADER.NIK,
              SERI: B_HEADER.SERI,
              KODE_DOKUMEN_PABEAN: B_HEADER.KODE_DOKUMEN_PABEAN,
              MODE_SOURCE: B_HEADER.MODE_SOURCE,
              ID_COMPANY: B_HEADER.ID_COMPANY,
              KODE_KANTOR_TUJUAN: B_HEADER.KODE_KANTOR_TUJUAN,
              KODE_JENIS_TPB: B_HEADER.KODE_JENIS_TPB,
              KODE_TUJUAN_PEMASUKAN: B_HEADER.KODE_TUJUAN_PEMASUKAN,
              KODE_TUJUAN_PENGIRIMAN: B_HEADER.KODE_TUJUAN_PENGIRIMAN,
              KODE_TPS: B_HEADER.KODE_TPS,
              KODE_JENIS_TPB: B_HEADER.KODE_JENIS_TPB,
              KODE_CARA_BAYAR: B_HEADER.KODE_CARA_BAYAR,
              TANGGAL_AJU: B_HEADER.TANGGAL_AJU ? moment(B_HEADER.TANGGAL_AJU).format("YYYY-MM-DD") : "",
              NOMOR_DAFTAR: B_HEADER.NOMOR_DAFTAR,
              TANGGAL_DAFTAR: B_HEADER.TANGGAL_DAFTAR ? moment(B_HEADER.TANGGAL_DAFTAR).format("YYYY-MM-DD") : "",
              NOMOR_BC11: B_HEADER.NOMOR_BC11 ? B_HEADER.NOMOR_BC11 : "",
              TANGGAL_BC11: B_HEADER.TANGGAL_BC11 ? moment(B_HEADER.TANGGAL_BC11).format("YYYY-MM-DD") : "",
              POS_BC11: B_HEADER.POS_BC11 ? B_HEADER.POS_BC11 : "",
              SUBPOS_BC11: B_HEADER.SUBPOS_BC11 ? B_HEADER.SUBPOS_BC11 : "",
              FOB: B_HEADER.FOB ? B_HEADER.FOB : 0,
              CIF: B_HEADER.CIF ? B_HEADER.CIF : 0,
              FREIGHT: B_HEADER.FREIGHT ? B_HEADER.FREIGHT : 0,
              NETTO: B_HEADER.NETTO ? B_HEADER.NETTO : 0,
              BRUTO: B_HEADER.BRUTO ? B_HEADER.BRUTO : 0,
              CIF_RUPIAH: B_HEADER.CIF_RUPIAH ? B_HEADER.CIF_RUPIAH : 0,
              NDPBM: B_HEADER.NDPBM ? B_HEADER.NDPBM : 0,
              UANGMUKA: B_HEADER.UANGMUKA ? B_HEADER.UANGMUKA : 0,
              VD: B_HEADER.VD ? B_HEADER.VD : 0,
              KODE_VALUTA: B_HEADER.KODE_VALUTA ? B_HEADER.KODE_VALUTA : "",
              KODE_TUJUAN_TPB: B_HEADER.KODE_TUJUAN_TPB ? B_HEADER.KODE_TUJUAN_TPB : "",
              POSTINGSTATUS: B_HEADER.POSTINGSTATUS ? B_HEADER.POSTINGSTATUS : "",
              POSTINGDATE: B_HEADER.POSTINGDATE ? B_HEADER.POSTINGDATE : "",
              POSTINGUSER: B_HEADER.POSTINGUSER ? B_HEADER.POSTINGUSER : "",
            });

            if (B_HEADER.KODE_DOKUMEN_PABEAN === "23" || B_HEADER.KODE_DOKUMEN_PABEAN === "40") {
              FRM.query("textfield[name=NOMOR_AJU]")[0].setReadOnly(true);
            } else {
              FRM.query("textfield[name=NOMOR_AJU]")[0].setReadOnly(false);
            }
          }

          // pengisian barang
          //==================================================
          if (val.B_BARANG !== null) {
            var B_BARANG = Ext.decode(val.B_BARANG, true);
            var GRIDbcin_barang = me.query("grid[pid=GRIDbcin_barang]")[0];
            Ext.Array.each(B_BARANG, function (rec) {
              GRIDbcin_barang.getStore().add(rec);
            });
          }
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  nbtcancel: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbc_in")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      if (vdt.POSTINGSTATUS !== "OPEN") {
        COMP.TipToast.toast("Error", "Dokumen sudah di Posting tidak bisa dilakukan perubahan kembali", { cls: "danger", delay: 2000 });
        return false;
      }
      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Cancel Dokumen:" + vdt.NOMOR_AJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_edit",
              module: "CANCEL_DOKUMEN",
              VNOMORAJU: vdt.NOMOR_AJU,
              VMODESOURCE: vdt.MODE_SOURCE,
              VKODEDOKUMENPABEAN: vdt.KODE_DOKUMEN_PABEAN,
              VHEADER: Ext.encode(vdt),
              VENTITAS: "[]",
              VDOKUMEN: "[]",
              VPENGANGKUT: "[]",
              VKEMASAN: "[]",
              VKONTAINER: "[]",
              VBARANG: "[]",
              VBARANGTARIF: "[]",
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];
              if (val.success === "true") {
                MAIN_FRM.close();
                GRID.getStore().load();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
              }
            }, this);
          }
        },
        this
      );
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  nbtsave: function (vdt) {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbc_in")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      vdt.MODULSAVE = "SAVE";
      if (vdt.POSTINGSTATUS !== "OPEN") {
        COMP.TipToast.toast("Error", "Dokumen sudah di Posting tidak bisa dilakukan perubahan kembali", { cls: "danger", delay: 2000 });
        return false;
      }

      var GRIDbcin_pengangkut = MAIN_FRM.query("grid[pid=GRIDbcin_pengangkut]")[0];
      var STpengangkut = GRIDbcin_pengangkut.getStore().getData();
      var DATA_pengangkut = [];
      STpengangkut.each(function (rec) {
        DATA_pengangkut.push(rec.data);
      });

      var GRIDbcin_entitas = MAIN_FRM.query("grid[pid=GRIDbcin_entitas]")[0];
      var STentitas = GRIDbcin_entitas.getStore().getData();
      var DATA_entitas = [];
      STentitas.each(function (rec) {
        DATA_entitas.push(rec.data);
      });

      var GRIDkontainer = MAIN_FRM.query("grid[pid=GRIDkontainer]")[0];
      var STkontainer = GRIDkontainer.getStore().getData();
      var DATA_kontainer = [];
      STkontainer.each(function (rec) {
        DATA_kontainer.push(rec.data);
      });

      var GRIDbcin_kemasan = MAIN_FRM.query("grid[pid=GRIDbcin_kemasan]")[0];
      var STkemasan = GRIDbcin_kemasan.getStore().getData();
      var DATA_kemasan = [];
      STkemasan.each(function (rec) {
        DATA_kemasan.push(rec.data);
      });

      var GRIDbcin_dokumen = MAIN_FRM.query("grid[pid=GRIDbcin_dokumen]")[0];
      var STdokumen = GRIDbcin_dokumen.getStore().getData();
      var DATA_dokumen = [];
      STdokumen.each(function (rec) {
        rec.set("TANGGAL_DOKUMEN", moment(rec.data.TANGGAL_DOKUMEN).format("YYYY-MM-DD"));
        DATA_dokumen.push(rec.data);
      });

      vdt.TANGGAL_BC11 = vdt.TANGGAL_BC11 ? moment(vdt.TANGGAL_BC11).format("YYYY-MM-DD") : null;
      vdt.TANGGAL_AJU = vdt.TANGGAL_AJU ? moment(vdt.TANGGAL_AJU).format("YYYY-MM-DD") : null;
      vdt.TANGGAL_DAFTAR = vdt.TANGGAL_DAFTAR ? moment(vdt.TANGGAL_DAFTAR).format("YYYY-MM-DD") : null;

      Ext.MessageBox.confirm(
        "Konfirmasi Update",
        "Konfirmasi Update Dokumen:" + vdt.NOMOR_AJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_edit",
              module: "UPDATE_DOKUMEN",
              VNOMORAJU: vdt.NOMOR_AJU,
              VMODESOURCE: vdt.MODE_SOURCE,
              VKODEDOKUMENPABEAN: vdt.KODE_DOKUMEN_PABEAN,
              VHEADER: Ext.encode(vdt),
              VENTITAS: Ext.encode(DATA_entitas),
              VDOKUMEN: Ext.encode(DATA_dokumen),
              VPENGANGKUT: Ext.encode(DATA_pengangkut),
              VKEMASAN: Ext.encode(DATA_kemasan),
              VKONTAINER: Ext.encode(DATA_kontainer),
              VBARANG: "[]",
              VBARANGTARIF: "[]",
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];
              console.log(val);
              if (val.success === "true") {
                MAIN_FRM.close();
                GRID.getStore().load();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
              }
            }, this);
          }
        },
        this
      );
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  nbtposting: function (vdt) {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbc_in")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      vdt.MODULSAVE = "POSTING";
      if (vdt.POSTINGSTATUS !== "OPEN") {
        COMP.TipToast.toast("Error", "Dokumen sudah di Posting tidak bisa dilakukan perubahan kembali", { cls: "danger", delay: 2000 });
        return false;
      }

      var GRIDbcin_pengangkut = MAIN_FRM.query("grid[pid=GRIDbcin_pengangkut]")[0];
      var STpengangkut = GRIDbcin_pengangkut.getStore().getData();
      var DATA_pengangkut = [];
      STpengangkut.each(function (rec) {
        DATA_pengangkut.push(rec.data);
      });

      var GRIDbcin_entitas = MAIN_FRM.query("grid[pid=GRIDbcin_entitas]")[0];
      var STentitas = GRIDbcin_entitas.getStore().getData();
      var DATA_entitas = [];
      STentitas.each(function (rec) {
        DATA_entitas.push(rec.data);
      });

      var GRIDbcin_kontainer = MAIN_FRM.query("grid[pid=GRIDbcin_kontainer]")[0];
      var STkontainer = GRIDbcin_kontainer.getStore().getData();
      var DATA_kontainer = [];
      STkontainer.each(function (rec) {
        DATA_kontainer.push(rec.data);
      });

      var GRIDbcin_kemasan = MAIN_FRM.query("grid[pid=GRIDbcin_kemasan]")[0];
      var STkemasan = GRIDbcin_kemasan.getStore().getData();
      var DATA_kemasan = [];
      STkemasan.each(function (rec) {
        DATA_kemasan.push(rec.data);
      });

      var GRIDbcin_dokumen = MAIN_FRM.query("grid[pid=GRIDbcin_dokumen]")[0];
      var STdokumen = GRIDbcin_dokumen.getStore().getData();
      var DATA_dokumen = [];
      STdokumen.each(function (rec) {
        rec.set("TANGGAL_DOKUMEN", moment(rec.data.TANGGAL_DOKUMEN).format("YYYY-MM-DD"));
        DATA_dokumen.push(rec.data);
      });

      vdt.TANGGAL_BC11 = vdt.TANGGAL_BC11 ? moment(vdt.TANGGAL_BC11).format("YYYY-MM-DD") : null;
      vdt.TANGGAL_AJU = vdt.TANGGAL_AJU ? moment(vdt.TANGGAL_AJU).format("YYYY-MM-DD") : null;
      vdt.TANGGAL_DAFTAR = vdt.TANGGAL_DAFTAR ? moment(vdt.TANGGAL_DAFTAR).format("YYYY-MM-DD") : null;

      Ext.MessageBox.confirm(
        "Konfirmasi Update",
        "Konfirmasi Update Dokumen:" + vdt.NOMOR_AJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_edit",
              module: "UPDATE_DOKUMEN",
              VNOMORAJU: vdt.NOMOR_AJU,
              VMODESOURCE: vdt.MODE_SOURCE,
              VKODEDOKUMENPABEAN: vdt.KODE_DOKUMEN_PABEAN,
              VHEADER: Ext.encode(vdt),
              VENTITAS: Ext.encode(DATA_entitas),
              VDOKUMEN: Ext.encode(DATA_dokumen),
              VPENGANGKUT: Ext.encode(DATA_pengangkut),
              VKEMASAN: Ext.encode(DATA_kemasan),
              VKONTAINER: Ext.encode(DATA_kontainer),
              VBARANG: "[]",
              VBARANGTARIF: "[]",
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];
              console.log(val);
              if (val.success === "true") {
                MAIN_FRM.close();
                GRID.getStore().load();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
              }
            }, this);
          }
        },
        this
      );
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  nbtfrom_portal: function (cmp) {
    console.log(cmp);
    var FRMmain = cmp.up("window");
    var FRM = FRMmain.query("form")[0];
    var vdt = FRM.getValues(false, false, false, true);
    alert(vdt.KODE_DOKUMEN_PABEAN);
  },
  nbtsendportal: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbc_in")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      if (vdt.POSTINGSTATUS === "OPEN") {
        COMP.TipToast.toast("Error", "Lakukan proses kunci perubahan lebih dulu sebelum send to portal", { cls: "danger", delay: 2000 });
        return false;
      }
      Ext.MessageBox.confirm(
        "Konfirmasi Send To Portal",
        "Konfirmasi Pengiriman ke Portal, Dokumen:" + vdt.NOMOR_AJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_sendportal",
              module: "SEND_PORTAL",
              VNOMORAJU: vdt.NOMOR_AJU,
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];

              if (val.success === "true") {
                MAIN_FRM.close();
                GRID.getStore().load();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
              } else {
                COMP.TipToast.toast("false", val.message, { cls: "danger", delay: 3000 });
              }
            }, this);
          }
        },
        this
      );
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
