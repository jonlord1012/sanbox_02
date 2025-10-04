Ext.define("TDK.EXIM_AW.bcin_23.Cbcin_23", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cbcin_23",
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
    this.var_data_dokumen = "[]";
    this.var_data_barang = "[]";
    this.var_data_barang_tarif = "[]";
    this.var_data_barang_dokumen = "[]";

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
      console.log("load Controller Cbcin_23");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_click: function () {
    try {
      var GRID = Ext.ComponentQuery.query("bcin_23 GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdetail_rows_click: function (xgrid, rowIndex, colIndex, e, a, rec) {
    try {
      var me = this;
      xgrid.getSelectionModel().select(rowIndex);
      var vdt = rec.data;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.ComponentQuery.query("FRMbcin_23")[0];
      if (!popup) {
        popup = Ext.create("TDK.EXIM_AW.bcin_23.FRMbcin_23");
        popup.on(
          "show",
          function () {
            try {
              var params = Ext.encode({
                method: "process_edit",
                module: "LOAD_DATA",
                VNOMORAJU: vdt.NOMOR_AJU,
                VMODESOURCE: vdt.MODE_SOURCE,
                VHEADER: "[]",
                VENTITAS: "[]",
                VDOKUMEN: "[]",
                VPENGANGKUT: "[]",
                VKEMASAN: "[]",
                VKONTAINER: "[]",
                VBARANG: "[]",
                VBARANGTARIF: "[]",
                VPUNGUTAN: "[]",
              });
              var hasil = COMP.run.getservice(vconfig.service_api + "bcin_23/bcin_23", params, "POST", me.var_global.jwt);
              hasil.then(function (content) {
                var val = Ext.decode(content, true)[0];
                if (val.success == "true") {
                  COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });

                  if (val.B_HEADER !== null) {
                    var B_HEADER = Ext.decode(val.B_HEADER, true)[0];
                    var FRM = popup.query("form")[0];
                    FRM.getForm().setValues({
                      ID: B_HEADER.ID,
                      NOMOR_AJU: B_HEADER.NOMOR_AJU,
                      ASAL_DATA: B_HEADER.ASAL_DATA ? B_HEADER.ASAL_DATA : 'S',
                      SERI: B_HEADER.SERI ? B_HEADER.SERI : 0,
                      KODE_DOKUMEN_PABEAN: B_HEADER.KODE_DOKUMEN_PABEAN,
                      MODE_SOURCE: B_HEADER.MODE_SOURCE ? B_HEADER.MODE_SOURCE : 'BICC',
                      ID_COMPANY: B_HEADER.ID_COMPANY ? B_HEADER.ID_COMPANY : 'AW',

                      POSTINGSTATUS: B_HEADER.POSTINGSTATUS ? B_HEADER.POSTINGSTATUS : "OPEN",
                      POSTINGUSER: B_HEADER.POSTINGUSER ? B_HEADER.POSTINGUSER : "",
                      POSTINGDATE: B_HEADER.POSTINGDATE ? B_HEADER.POSTINGDATE : "",
                      NOMOR_RESPON: B_HEADER.NOMOR_RESPON ? B_HEADER.NOMOR_RESPON : "--",
                      PORTAL_STATUS: B_HEADER.PORTAL_STATUS ? B_HEADER.PORTAL_STATUS : "---",

                      TANGGAL_AJU: B_HEADER.TANGGAL_AJU ? moment(B_HEADER.TANGGAL_AJU).format("YYYY-MM-DD") : "",
                      NOMOR_DAFTAR: B_HEADER.NOMOR_DAFTAR,
                      TANGGAL_DAFTAR: B_HEADER.TANGGAL_DAFTAR ? moment(B_HEADER.TANGGAL_DAFTAR).format("YYYY-MM-DD") : "",

                      KODE_KANTOR: B_HEADER.KODE_KANTOR,
                      KODE_KANTORNAME: B_HEADER.KODE_KANTORNAME,
                      KODE_KANTOR_BONGKAR: B_HEADER.KODE_KANTOR_BONGKAR,
                      KODE_KANTOR_BONGKARNAME: B_HEADER.KODE_KANTOR_BONGKARNAME,
                      KODE_KANTOR_TUJUAN: B_HEADER.KODE_KANTOR_TUJUAN,
                      KODE_KANTOR_TUJUANNAME: B_HEADER.KODE_KANTOR_TUJUANNAME,
                      KODE_JENIS_TPB: B_HEADER.KODE_JENIS_TPB,
                      KODE_JENIS_TPBNAME: B_HEADER.KODE_JENIS_TPBNAME,
                      KODE_TUJUAN_TPB: B_HEADER.KODE_TUJUAN_TPB,
                      KODE_TUJUAN_TPBNAME: B_HEADER.KODE_TUJUAN_TPBNAME,
                      KODE_TUJUAN_PEMASUKAN: B_HEADER.KODE_TUJUAN_PEMASUKAN,
                      KODE_TUJUAN_PEMASUKANNAME: B_HEADER.KODE_TUJUAN_PEMASUKANNAME,
                      KODE_TUJUAN_PENGIRIMAN: B_HEADER.KODE_TUJUAN_PENGIRIMAN,
                      KODE_TUJUAN_PENGIRIMANNAME: B_HEADER.KODE_TUJUAN_PENGIRIMANNAME,

                      KODE_TPS: B_HEADER.KODE_TPS,
                      KODE_TPSNAME: B_HEADER.KODE_TPSNAME,

                      KODE_VALUTA: B_HEADER.KODE_VALUTA ? B_HEADER.KODE_VALUTA : "IDR",
                      KODE_VALUTA_NAME: B_HEADER.KODE_VALUTA_NAME ? B_HEADER.KODE_VALUTA_NAME : "RUPIAH",
                      FOB: B_HEADER.FOB ? B_HEADER.FOB : 0,
                      NDPBM: B_HEADER.NDPBM ? B_HEADER.NDPBM : 0,
                      CIF: B_HEADER.CIF ? B_HEADER.CIF : 0,
                      CIF_RUPIAH: B_HEADER.CIF_RUPIAH ? B_HEADER.CIF_RUPIAH : B_HEADER.HARGA_PENYERAHAN,
                      FREIGHT: B_HEADER.FREIGHT ? B_HEADER.FREIGHT : 0,
                      BRUTO: B_HEADER.BRUTO ? B_HEADER.BRUTO : 0,
                      NETTO: B_HEADER.NETTO ? B_HEADER.NETTO : 0,


                      KODE_TUTUP_PU: B_HEADER.KODE_TUTUP_PU,
                      KODE_CARA_BAYAR: B_HEADER.KODE_CARA_BAYAR,
                      KODE_CARA_BAYARNAME: B_HEADER.KODE_CARA_BAYARNAME,
                      NOMOR_BC11: B_HEADER.NOMOR_BC11,
                      TANGGAL_BC11: B_HEADER.TANGGAL_BC11 ? moment(B_HEADER.TANGGAL_BC11).format("YYYY-MM-DD") : "",
                      SUBPOS_BC11: B_HEADER.SUBPOS_BC11,
                      POS_BC11: B_HEADER.POS_BC11,



                      KODE_PEL_MUAT: B_HEADER.KODE_PEL_MUAT,
                      KODE_PEL_MUATNAME: B_HEADER.KODE_PEL_MUATNAME,
                      KODE_PEL_TRANSIT: B_HEADER.KODE_PEL_TRANSIT,
                      KODE_PEL_TRANSITNAME: B_HEADER.KODE_PEL_TRANSITNAME,
                      KODE_PEL_BONGKAR: B_HEADER.KODE_PEL_BONGKAR,
                      KODE_PEL_BONGKARNAME: B_HEADER.KODE_PEL_BONGKARNAME,
                    });
                  }

                  if (val.B_DOKUMEN !== null) {
                    var B_DOKUMEN = Ext.decode(val.B_DOKUMEN, true);
                    var GRIDbcin_23_dokumen = popup.query("grid[pid=GRIDbcin_23_dokumen]")[0];
                    Ext.Array.each(B_DOKUMEN, function (rec) {
                      GRIDbcin_23_dokumen.getStore().add(rec);
                    });
                  }

                  if (val.B_ENTITAS !== null) {
                    var B_ENTITAS = Ext.decode(val.B_ENTITAS, true);
                    var FRM = popup.query("form")[0];
                    Ext.Array.each(B_ENTITAS, function (rec) {
                      if ((rec.SERIENTITAS === 1) || (rec.SERIENTITAS === 7)) {
                        FRM.getForm().setValues({
                          ENTITAS1_SERIENTITAS: rec.SERIENTITAS,
                          ENTITAS1_KODEENTITAS: rec.KODEENTITAS,
                          ENTITAS1_KODEJENISIDENTITAS: rec.KODEJENISIDENTITAS,
                          ENTITAS1_KODESTATUS: rec.KODESTATUS,
                          ENTITAS1_NAMAENTITAS: rec.NAMAENTITAS,
                          ENTITAS1_ALAMATENTITAS: rec.ALAMATENTITAS,
                          ENTITAS1_KODENEGARA: rec.KODENEGARA,
                          ENTITAS1_NOMORIJINENTITAS: rec.NOMORIJINENTITAS,
                          ENTITAS1_TANGGALIJINENTITAS: rec.TANGGALIJINENTITAS,
                          ENTITAS1_NIBENTITAS: rec.NIBENTITAS,
                          ENTITAS1_KODEJENISAPI: rec.KODEJENISAPI,
                          ENTITAS1_NOMORIDENTITAS: rec.NOMORIDENTITAS,
                        });
                      }
                      if ((rec.SERIENTITAS === 2) || (rec.SERIENTITAS === 9)) {
                        FRM.getForm().setValues({
                          ENTITAS2_SERIENTITAS: rec.SERIENTITAS,
                          ENTITAS2_KODEENTITAS: rec.KODEENTITAS,
                          ENTITAS2_KODEJENISIDENTITAS: rec.KODEJENISIDENTITAS,
                          ENTITAS2_KODESTATUS: rec.KODESTATUS,
                          ENTITAS2_NAMAENTITAS: rec.NAMAENTITAS,
                          ENTITAS2_ALAMATENTITAS: rec.ALAMATENTITAS,
                          ENTITAS2_KODENEGARA: rec.KODENEGARA,
                          ENTITAS2_NIBENTITAS: rec.NIBENTITAS,
                          ENTITAS2_KODEJENISAPI: rec.KODEJENISAPI,
                          ENTITAS2_NOMORIDENTITAS: rec.NOMORIDENTITAS,
                        });
                      }
                      if (rec.SERIENTITAS === 3) {
                        FRM.getForm().setValues({
                          ENTITAS3_SERIENTITAS: rec.SERIENTITAS,
                          ENTITAS3_KODEENTITAS: rec.KODEENTITAS,
                          ENTITAS3_KODEJENISIDENTITAS: rec.KODEJENISIDENTITAS,
                          ENTITAS3_KODESTATUS: rec.KODESTATUS,
                          ENTITAS3_NAMAENTITAS: rec.NAMAENTITAS,
                          ENTITAS3_ALAMATENTITAS: rec.ALAMATENTITAS,
                          ENTITAS3_KODENEGARA: rec.KODENEGARA,
                          ENTITAS3_NIBENTITAS: rec.NIBENTITAS,
                          ENTITAS3_KODEJENISAPI: rec.KODEJENISAPI,
                          ENTITAS3_NOMORIDENTITAS: rec.NOMORIDENTITAS,
                        });
                      }
                    });
                  }
                  if (val.B_PENGANGKUT !== null) {
                    var B_PENGANGKUT = Ext.decode(val.B_PENGANGKUT, true);
                    var GRIDbcin_23_pengangkut = popup.query("grid[pid=GRIDbcin_23_pengangkut]")[0];
                    Ext.Array.each(B_PENGANGKUT, function (rec) {
                      GRIDbcin_23_pengangkut.getStore().add(rec);
                    });
                  }
                  if (val.B_PUNGUTAN !== null) {
                    var B_PUNGUTAN = Ext.decode(val.B_PUNGUTAN, true);
                    var GRIDbcin_23_pungutan = popup.query("grid[pid=GRIDbcin_23_pungutan]")[0];
                    Ext.Array.each(B_PUNGUTAN, function (rec) {
                      GRIDbcin_23_pungutan.getStore().add(rec);
                    });
                  }
                  if (val.B_KONTAINER !== null) {
                    var B_KONTAINER = Ext.decode(val.B_KONTAINER, true);
                    var GRIDbcin_23_kontainer = popup.query("grid[pid=GRIDbcin_23_kontainer]")[0];
                    Ext.Array.each(B_KONTAINER, function (rec) {
                      GRIDbcin_23_kontainer.getStore().add(rec);
                    });
                  }
                  if (val.B_KEMASAN !== null) {
                    var B_KEMASAN = Ext.decode(val.B_KEMASAN, true);
                    var GRIDbcin_23_kemasan = popup.query("grid[pid=GRIDbcin_23_kemasan]")[0];
                    Ext.Array.each(B_KEMASAN, function (rec) {
                      GRIDbcin_23_kemasan.getStore().add(rec);
                    });
                  }

                  if (val.B_JAMINAN !== null) {
                    var B_JAMINAN = Ext.decode(val.B_JAMINAN, true);
                    var GRIDbcin_23_jaminan = popup.query("grid[pid=GRIDbcin_23_jaminan]")[0];
                    Ext.Array.each(B_JAMINAN, function (rec) {
                      GRIDbcin_23_jaminan.getStore().add(rec);
                    });
                  }
                  /*
                  if (val.B_PUNGUTAN !== null) {
                    var B_PUNGUTAN = Ext.decode(val.B_PUNGUTAN, true);
                    var FRM = popup.query("form")[0];
                    Ext.Array.each(B_PUNGUTAN, function (rec) {
                      if (rec.EDS_NOMOR_AJU) {
                        FRM.getForm().setValues({
                          KODEJENISPUNGUTAN: rec.KODEJENISPUNGUTAN,
                          KODEFASILITASTARIF: rec.KODEFASILITASTARIF,
                          NILAIPUNGUTAN: rec.NILAIPUNGUTAN,
                        });
                      }
                    });
                  }*/
                  if (val.B_BARANG !== null) {
                    var B_BARANG = Ext.decode(val.B_BARANG, true);
                    var GRIDbcin_23_barang = popup.query("grid[pid=GRIDbcin_23_barang]")[0];
                    Ext.Array.each(B_BARANG, function (rec) {
                      GRIDbcin_23_barang.getStore().add(rec);
                    });
                  }
                } else {
                  COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
                }
              }, this);
            } catch (ex) {
              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
            }
          },
          this
        );
      }
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btcancel_click: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcin_23")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      if (vdt.POSTINGSTATUS !== "OPEN") {
        COMP.TipToast.toast("Error", "Dokumen sudah di Posting tidak bisa dilakukan perubahan kembali", { cls: "danger", delay: 2000 });
        return false;
      }

      var GRIDbcin_23_dokumen = MAIN_FRM.query("grid[pid=GRIDbcin_23_dokumen]")[0];
      var STdokumen = GRIDbcin_23_dokumen.getStore().getData();
      var DATA_dokumen = [];
      STdokumen.each(function (rec) {
        rec.set("TANGGAL_DOKUMEN", moment(rec.data.TANGGAL_DOKUMEN).format("YYYY-MM-DD"));
        DATA_dokumen.push(rec.data);
      });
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
              VHEADER: Ext.encode(vdt),
              VENTITAS: "[]",
              VDOKUMEN: Ext.encode(DATA_dokumen),
              VPENGANGKUT: "[]",
              VKEMASAN: "[]",
              VKONTAINER: "[]",
              VBARANG: "[]",
              VBARANGTARIF: "[]",
              VPUNGUTAN: "[]",
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "bcin_23/bcin_23", params, "POST", me.var_global.jwt);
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
  btupdate_click: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcin_23")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      vdt.MODULSAVE = "SAVE";
      if (vdt.POSTINGSTATUS !== "OPEN") {
        COMP.TipToast.toast("Error", "Dokumen sudah di Posting tidak bisa dilakukan perubahan kembali", { cls: "danger", delay: 2000 });
        return false;
      }
      return this.proses_update(vdt);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  proses_update: function (vdt) {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcin_23")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];

      var GRIDbcin_23_pengangkut = MAIN_FRM.query("grid[pid=GRIDbcin_23_pengangkut]")[0];
      var STpengangkut = GRIDbcin_23_pengangkut.getStore().getData();
      var DATA_pengangkut = [];
      STpengangkut.each(function (rec) {
        DATA_pengangkut.push(rec.data);
      });

      var GRIDbcin_23_kontainer = MAIN_FRM.query("grid[pid=GRIDbcin_23_kontainer]")[0];
      var STkontainer = GRIDbcin_23_kontainer.getStore().getData();
      var DATA_kontainer = [];
      STkontainer.each(function (rec) {
        DATA_kontainer.push(rec.data);
      });

      var GRIDbcin_23_kemasan = MAIN_FRM.query("grid[pid=GRIDbcin_23_kemasan]")[0];
      var STkemasan = GRIDbcin_23_kemasan.getStore().getData();
      var DATA_kemasan = [];
      STkemasan.each(function (rec) {
        DATA_kemasan.push(rec.data);
      });

      var GRIDbcin_23_pungutan = MAIN_FRM.query("grid[pid=GRIDbcin_23_pungutan]")[0];
      var STpungutan = GRIDbcin_23_pungutan.getStore().getData();
      var DATA_pungutan = [];
      STpungutan.each(function (rec) {
        DATA_pungutan.push(rec.data);
      });

      var GRIDbcin_23_jaminan = MAIN_FRM.query("grid[pid=GRIDbcin_23_jaminan]")[0];
      var STjaminan = GRIDbcin_23_jaminan.getStore().getData();
      var DATA_jaminan = [];
      STjaminan.each(function (rec) {
        DATA_jaminan.push(rec.data);
      });

      var GRIDbcin_23_dokumen = MAIN_FRM.query("grid[pid=GRIDbcin_23_dokumen]")[0];
      var STdokumen = GRIDbcin_23_dokumen.getStore().getData();
      var DATA_dokumen = [];
      STdokumen.each(function (rec) {
        rec.set("TANGGAL_DOKUMEN", moment(rec.data.TANGGAL_DOKUMEN).format("YYYY-MM-DD"));
        DATA_dokumen.push(rec.data);
      });

      var DATA_entitas = [
        {
          SERIENTITAS: vdt.ENTITAS1_SERIENTITAS ?? "",
          KODEENTITAS: vdt.ENTITAS1_KODEENTITAS ?? "",
          KODEJENISIDENTITAS: vdt.ENTITAS1_KODEJENISIDENTITAS ?? "",
          KODESTATUS: vdt.ENTITAS1_KODESTATUS ?? "",
          NAMAENTITAS: vdt.ENTITAS1_NAMAENTITAS ?? "",
          ALAMATENTITAS: vdt.ENTITAS1_ALAMATENTITAS ?? "",
          KODENEGARA: vdt.ENTITAS1_KODENEGARA ?? "",
          NOMORIJINENTITAS: vdt.ENTITAS1_NOMORIJINENTITAS ?? "",
          TANGGALIJINENTITAS: vdt.ENTITAS1_TANGGALIJINENTITAS ?? "",
          NIBENTITAS: vdt.ENTITAS1_NIBENTITAS ?? "",
          KODEJENISAPI: vdt.ENTITAS1_KODEJENISAPI ?? "",
          NOMORIDENTITAS: vdt.ENTITAS1_NOMORIDENTITAS ?? "",
          EDS_NOMOR_AJU: vdt.NOMOR_AJU ?? "",
        },
        {
          SERIENTITAS: vdt.ENTITAS2_SERIENTITAS ?? "",
          KODEENTITAS: vdt.ENTITAS2_KODEENTITAS ?? "",
          KODEJENISIDENTITAS: vdt.ENTITAS2_KODEJENISIDENTITAS ?? "",
          KODESTATUS: vdt.ENTITAS2_KODESTATUS ?? "",
          NAMAENTITAS: vdt.ENTITAS2_NAMAENTITAS ?? "",
          ALAMATENTITAS: vdt.ENTITAS2_ALAMATENTITAS ?? "",
          KODENEGARA: vdt.ENTITAS2_KODENEGARA ?? "",
          NOMORIJINENTITAS: vdt.ENTITAS2_NOMORIJINENTITAS ?? "",
          TANGGALIJINENTITAS: vdt.ENTITAS2_TANGGALIJINENTITAS ?? "",
          NIBENTITAS: vdt.ENTITAS2_NIBENTITAS ?? "",
          KODEJENISAPI: vdt.ENTITAS2_KODEJENISAPI ?? "",
          NOMORIDENTITAS: vdt.ENTITAS2_NOMORIDENTITAS ?? "",
          EDS_NOMOR_AJU: vdt.NOMOR_AJU ?? "",
        },
        {
          SERIENTITAS: vdt.ENTITAS3_SERIENTITAS,
          KODEENTITAS: vdt.ENTITAS3_KODEENTITAS,
          KODEJENISIDENTITAS: vdt.ENTITAS3_KODEJENISIDENTITAS,
          KODESTATUS: vdt.ENTITAS3_KODESTATUS,
          NAMAENTITAS: vdt.ENTITAS3_NAMAENTITAS,
          ALAMATENTITAS: vdt.ENTITAS3_ALAMATENTITAS,
          KODENEGARA: vdt.ENTITAS3_KODENEGARA,
          NOMORIJINENTITAS: vdt.ENTITAS3_NOMORIJINENTITAS,
          TANGGALIJINENTITAS: vdt.ENTITAS3_TANGGALIJINENTITAS,
          NIBENTITAS: vdt.ENTITAS3_NIBENTITAS,
          KODEJENISAPI: vdt.ENTITAS3_KODEJENISAPI,
          NOMORIDENTITAS: vdt.ENTITAS3_NOMORIDENTITAS,
          EDS_NOMOR_AJU: vdt.NOMOR_AJU,
        },
      ];

      vdt.TANGGAL_DAFTAR = vdt.TANGGAL_DAFTAR ? moment(vdt.TANGGAL_DAFTAR).format("YYYY-MM-DD") : null;
      vdt.TANGGAL_AJU = vdt.TANGGAL_AJU ? moment(vdt.TANGGAL_AJU).format("YYYY-MM-DD") : null;
      vdt.NOMOR_AJU = vdt.NOMOR_AJU;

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
              VHEADER: Ext.encode(vdt),
              VENTITAS: Ext.encode(DATA_entitas),
              VDOKUMEN: Ext.encode(DATA_dokumen),
              VPENGANGKUT: Ext.encode(DATA_pengangkut),
              VKEMASAN: Ext.encode(DATA_kemasan),
              VKONTAINER: Ext.encode(DATA_kontainer),
              VBARANG: "[]",
              VBARANGTARIF: "[]",
              VPUNGUTAN: "[]",
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "bcin_23/bcin_23", params, "POST", me.var_global.jwt);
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
  btposting_click: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcin_23")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_40]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      if (vdt.POSTINGSTATUS !== "OPEN") {
        COMP.TipToast.toast("Error", "Dokumen sudah di Posting tidak bisa dilakukan perubahan kembali", { cls: "danger", delay: 2000 });
        return false;
      }
      vdt.MODULSAVE = "POSTING";
      return this.proses_update(vdt);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  nbtsendportal: function () {
    try {
      var me = this;
      var npopup = cmp.up('window');

      var MAIN_FRM = Ext.ComponentQuery.query("FRMbc_in")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      /*
    if (vdt.POSTINGSTATUS === "OPEN") {
        COMP.TipToast.toast("Error", "Lakukan proses kunci perubahan lebih dulu sebelum send to portal", { cls: "danger", delay: 2000 });
        return false;
      }
    */
      Ext.MessageBox.confirm(
        "Konfirmasi Send To Portal",
        "Konfirmasi Pengiriman ke Portal, Dokumen:" + vdt.NOMOR_AJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_sendportal",
              module: "SEND_PORTAL",
              VNOMORAJU: vdt.NOMOR_AJU,
              VIDCOMPANY: "aw",
              VBCTYPE: vdt.KODE_DOKUMEN_PABEAN,
            });
            var hasil = COMP.run.getservice(vconfig.service_portal + "main/sendToPortal", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success === "true") {
                COMP.TipToast.toast("Success", val.data.message, { cls: "success", delay: 3000 });
                npopup.close();
                GRID.getStore().load();

              } else {
                const response = Ext.decode(Ext.decode(val.message), true); //karena response json dua lapis makanya 2x di decode
                COMP.TipToast.toast(response.status, response.nomorAju + ' : ' + response.message, { cls: "danger", delay: 4000 });
                // var formattedMessages = val.message.message.join('<br>');
                // var popup_error = Ext.define('popup_bc_error', {
                //   extend: "Ext.window.Window",
                //   alias: "widget.popup_bc_error",
                //   reference: "popup_bc_error",
                //   closeAction: "destroy",
                //   modal: true,
                //   centered: true,
                //   width: mainpanel.getWidth() * 0.6,
                //   height: mainpanel.getHeight() * 0.6,
                //   autoScroll: false,
                //   layout: "fit",
                //   bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
                //   items: [
                //     {
                //       xtype: 'component',
                //       html: '<div style="white-space:pre-wrap">' + formattedMessages + '</div>'
                //     }
                //   ],
                // });
                // var popup = Ext.create(popup_error);
                // return popup.show();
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
  nbtsendportal_json: function (cmp) {
    try {
      var me = this;
      var popup = cmp.up("window");
      var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.FRMjson_layout", {
        nvdata: popup.nvdata,

      });
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  old_sendportal_json: function (cmp) {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcin_23")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      var popup = Ext.create("TDK.EXIM_AW.bcin_23.FRMjson23_layout", {
        nvdata: MAIN_FRM.nvdata,
      });
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  old_btsendportal_click: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcin_23")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      /*
      if (vdt.POSTINGSTATUS === "OPEN") {
        COMP.TipToast.toast("Error", "Lakukan proses kunci perubahan lebih dulu sebelum send to portal", { cls: "danger", delay: 2000 });
        return false;
      }
      */
      Ext.MessageBox.confirm(
        "Konfirmasi Send To Portal",
        "Konfirmasi Pengiriman ke Portal, Dokumen:" + vdt.NOMOR_AJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "sendToPortal",
              //module: "SEND_PORTAL",
              VNOMORAJU: vdt.NOMOR_AJU,
              VIDCOMPANY: "aw",
              VBCTYPE: vdt.KODE_DOKUMEN_PABEAN,

            });
            /*var hasil = COMP.run.getservice(vconfig.service_api + "bcin_40/bcin_40", params, "POST", me.var_global.jwt);*/
            var hasil = COMP.run.getservice(vconfig.service_portal + "main/testSend", params, "POST", me.var_global.jwt);

            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              //console.log(val);
              if (val.success == "true") {
                MAIN_FRM.close();
                GRID.getStore().load();
                COMP.TipToast.toast("Success", val.message.message, { cls: "success", delay: 3000 });
              } else {
                // const response = Ext.decode(Ext.decode(val.message), true); //karena response json dua lapis makanya 2x di decode
                //COMP.TipToast.toast(response.status, response.nomorAju+' : '+response.message, { cls: "danger", delay: 4000 });
                if (val.message.message instanceof Array) {
                  var formattedMessages = val.message.message.join('<li>');
                } else {
                  formattedMessages = val.message.message;
                }
                //console.log(formattedMessages);
                var popup_error = Ext.define('popup_bc_error', {
                  extend: "Ext.window.Window",
                  alias: "widget.popup_bc_error",
                  reference: "popup_bc_error",
                  closeAction: "destroy",
                  modal: true,
                  centered: true,
                  width: mainpanel.getWidth() * 0.6,
                  height: mainpanel.getHeight() * 0.6,
                  autoScroll: false,
                  layout: "fit",
                  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
                  items: [
                    {
                      xtype: "component",
                      html: '<div style="white-space:pre-wrap; padding:10px;">' +
                        ' Silahkan sesuaikan data dengan kebutuhan CEISA4.0 ; <br/>' +
                        '<ul><li>' + formattedMessages + "</ul></div>",
                    },
                  ],
                });
                var popup = Ext.create(popup_error);
                return popup.show();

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
  old__btget_from_portal: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcin_23")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      /*
      if (vdt.POSTINGSTATUS === "OPEN") {
        COMP.TipToast.toast("Error", "Lakukan proses kunci perubahan lebih dulu sebelum send to portal", { cls: "danger", delay: 2000 });
        return false;
      }*/
      Ext.MessageBox.confirm(
        "Konfirmasi Get From Portal",
        "Konfirmasi Pengiriman ke Portal, Dokumen:" + vdt.NOMOR_AJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "testStatus",
              VNOMORAJU: vdt.NOMOR_AJU,
              BCTYPE: vdt.KODE_DOKUMEN_PABEAN,

            });
            /*var hasil = COMP.run.getservice(vconfig.service_api + "bcin_40/bcin_40", params, "POST", me.var_global.jwt);*/
            var hasil = COMP.run.getservice(vconfig.service_portal + "main/testStatus", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];

              if (val.success == "true") {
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
  btget_from_portal: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcin_23")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcin_23 grid[pid=GRIDbcin_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      /*
      if (vdt.POSTINGSTATUS === "OPEN") {
        COMP.TipToast.toast("Error", "Lakukan proses kunci perubahan lebih dulu sebelum send to portal", { cls: "danger", delay: 2000 });
        return false;
      }
      */
      Ext.MessageBox.confirm(
        "Konfirmasi Get From Portal",
        //
        "<b>Proses Sinkronisasi: </b>" +
        //
        "<ol>" +
        "Konfirmasi Tarik Data dari Portal, Dokumen:" + vdt.NOMOR_AJU +
        "</li>" +
        "<li>Data draft pada IT Inventory Pabean <b>AKAN DIREPLACE</b> dengan Data PORTAL CEISA 40 </li>" +
        "<li><b>Data dan status dokumen</b> yang ditarik sesuai dengan Tanggal Eksekusi </li>" +
        "</ol>",

        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "testStatus",
              VNOMORAJU: vdt.NOMOR_AJU,
              BCTYPE: vdt.KODE_DOKUMEN_PABEAN,

              NOMORAJU: vdt.NOMOR_AJU,
              KODEDOKUMEN: vdt.KODE_DOKUMEN_PABEAN,

            });
            var hasil = COMP.run.getservice(vconfig.service_portal + "main/testStatus", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              console.log(val);
              if (val.success == "true") {
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                MAIN_FRM.close();
                GRID.getStore().load();
                //GRID.getStore().load();
              } else {
                COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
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
