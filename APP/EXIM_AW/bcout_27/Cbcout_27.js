Ext.define("TDK.EXIM_AW.bcout_27.Cbcout_27", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cbcout_27",
  init: function (view) {
    this.control({
      "bcout_27 button[pid=btrefresh]": { click: this.btrefresh_click },
      "bcout_27 combobox[name=CBO_FILTERKEY]": { select: this.btrefresh_click },
      "FRMbcout_27 button[pid=bttambah_dokumen]": { click: this.bttambah_dokumen_click },
      "FRMbcout_27 button[pid=btsearch]": { click: this.btsearch_click },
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
      console.log("load Controller Cbcout_27");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_click: function () {
    try {
      var GRID = Ext.ComponentQuery.query("bcout_27 GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  /*
  btdetail_rows_click: function (xgrid, rowIndex) {
    try {
      xgrid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMbcout_27", "TDK.EXIM_AW.bcout_27.FRMbcout_27", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  */
  btdetail_rows_click: function (xgrid, rowIndex, colIndex, e, a, rec) {
    try {
      var me = this;
      xgrid.getSelectionModel().select(rowIndex);
      var vdt = rec.data;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.ComponentQuery.query("FRMbcout_27")[0];
      if (!popup) {
        popup = Ext.create("TDK.EXIM_AW.bcout_27.FRMbcout_27");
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
              var hasil = COMP.run.getservice(vconfig.service_api + "bcout_27/bcout_27", params, "POST", me.var_global.jwt);
              hasil.then(function (content) {
                var val = Ext.decode(content, true)[0];
                if (val.success == "true") {
                  COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });

                  if (val.B_HEADER !== null) {
                    var B_HEADER = Ext.decode(val.B_HEADER, true)[0];
                    var FRM = popup.query("form")[0];
                    FRM.getForm().setValues({
                      ID: B_HEADER.ID,
                      NOMOR_AJU: B_HEADER.EDS_NOMOR_AJU,
                      ASAL_DATA: B_HEADER.ASAL_DATA ? B_HEADER.ASALDATA : 'S',
                      SERI: B_HEADER.SERI ? B_HEADER.SERI : 0,
                      KODE_DOKUMEN_PABEAN: B_HEADER.KODEDOKUMEN,
                      MODE_SOURCE: B_HEADER.MODE_SOURCE ? B_HEADER.MODE_SOURCE : 'WMS',
                      ID_COMPANY: B_HEADER.ID_COMPANY ? B_HEADER.ID_COMPANY : 'AW',

                      POSTINGSTATUS: B_HEADER.POSTINGSTATUS ? B_HEADER.POSTINGSTATUS : "OPEN",
                      POSTINGUSER: B_HEADER.POSTINGUSER ? B_HEADER.POSTINGUSER : "",
                      POSTINGDATE: B_HEADER.POSTINGDATE ? B_HEADER.POSTINGDATE : "",
                      NOMOR_RESPON: B_HEADER.NOMOR_RESPON ? B_HEADER.NOMOR_RESPON : "--",
                      PORTAL_STATUS: B_HEADER.PORTAL_STATUS ? B_HEADER.PORTAL_STATUS : "---",

                      TANGGAL_AJU: B_HEADER.TANGGALAJU ? moment(B_HEADER.TANGGALAJU).format("YYYY-MM-DD") : "",
                      NOMOR_DAFTAR: B_HEADER.NOMORDAFTAR,
                      TANGGAL_DAFTAR: B_HEADER.TANGGALDAFTAR ? moment(B_HEADER.TANGGALDAFTAR).format("YYYY-MM-DD") : "",

                      KODE_KANTOR: B_HEADER.KODEKANTOR,
                      KODE_KANTORNAME: B_HEADER.KODE_KANTORNAME,
                      KODE_KANTOR_BONGKAR: B_HEADER.KODEKANTORBONGKAR,
                      KODE_KANTOR_BONGKARNAME: B_HEADER.KODE_KANTOR_BONGKARNAME,
                      KODE_KANTOR_TUJUAN: B_HEADER.KODEKANTORTUJUAN,
                      KODE_KANTOR_TUJUANNAME: B_HEADER.KODE_KANTOR_TUJUANNAME,
                      KODE_JENIS_TPB: B_HEADER.KODEJENISTPB,
                      KODE_JENIS_TPBNAME: B_HEADER.KODE_JENIS_TPBNAME,
                      KODE_TUJUAN_TPB: B_HEADER.KODETUJUANTPB,
                      KODE_TUJUAN_TPBNAME: B_HEADER.KODE_TUJUAN_TPBNAME,
                      KODE_TUJUAN_PEMASUKAN: B_HEADER.KODETUJUANPEMASUKAN,
                      KODE_TUJUAN_PEMASUKANNAME: B_HEADER.KODE_TUJUAN_PEMASUKANNAME,
                      KODE_TUJUAN_PENGIRIMAN: B_HEADER.KODETUJUANPENGIRIMAN,
                      KODE_TUJUAN_PENGIRIMANNAME: B_HEADER.KODE_TUJUAN_PENGIRIMANNAME,

                      KODE_TPS: B_HEADER.KODETPS,
                      KODE_TPS_NAME: B_HEADER.KODE_TPS_NAME,

                      KODE_VALUTA: B_HEADER.KODEVALUTA ? B_HEADER.KODEVALUTA : "IDR",
                      KODE_VALUTA_NAME: B_HEADER.KODE_VALUTA_NAME ? B_HEADER.KODE_VALUTA_NAME : "RUPIAH",
                      FOB: B_HEADER.FOB ? B_HEADER.FOB : 0,
                      NDPBM: B_HEADER.NDPBM ? B_HEADER.NDPBM : 0,
                      CIF: B_HEADER.CIF ? B_HEADER.CIF : 0,
                      CIF_RUPIAH: B_HEADER.CIFRUPIAH ? B_HEADER.CIFRUPIAH : B_HEADER.HARGAPENYERAHAN,
                      FREIGHT: B_HEADER.FREIGHT ? B_HEADER.FREIGHT : 0,
                      BRUTO: B_HEADER.BRUTO ? B_HEADER.BRUTO : 0,
                      NETTO: B_HEADER.NETTO ? B_HEADER.NETTO : 0,

                      KODE_PEL_MUAT: B_HEADER.KODEPELMUAT,
                      KODE_PEL_MUATNAME: B_HEADER.KODE_PEL_MUATNAME,
                      KODE_PEL_TRANSIT: B_HEADER.KODEPELTRANSIT,
                      KODE_PEL_TRANSITNAME: B_HEADER.KODE_PEL_TRANSITNAME,
                      KODE_PEL_BONGKAR: B_HEADER.KODEPELBONGKAR,
                      KODE_PEL_BONGKARNAME: B_HEADER.KODE_PEL_BONGKARNAME,

                      KODE_CARA_BAYAR: B_HEADER.KODECARABAYAR,
                      KODE_CARA_BAYARNAME: B_HEADER.KODE_CARA_BAYARNAME,
                    });
                  }

                  if (val.B_DOKUMEN !== null) {
                    var B_DOKUMEN = Ext.decode(val.B_DOKUMEN, true);
                    var GRIDbcout_27_dokumen = popup.query("grid[pid=GRIDbcout_27_dokumen]")[0];
                    Ext.Array.each(B_DOKUMEN, function (rec) {
                      GRIDbcout_27_dokumen.getStore().add(rec);
                    });
                  }

                  if (val.B_ENTITAS !== null) {
                    var B_ENTITAS = Ext.decode(val.B_ENTITAS, true);
                    var FRM = popup.query("form")[0];
                    Ext.Array.each(B_ENTITAS, function (rec) {
                      if ((rec.KODEENTITAS === '3') || (rec.SERIENTITAS === 7)) {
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
                      if ((rec.KODEENTITAS === '7') || (rec.SERIENTITAS === 9)) {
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
                      if (rec.KODEENTITAS === '8') {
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
                    var GRIDbcout_27_pengangkut = popup.query("grid[pid=GRIDbcout_27_pengangkut]")[0];
                    Ext.Array.each(B_PENGANGKUT, function (rec) {
                      GRIDbcout_27_pengangkut.getStore().add(rec);
                    });
                  }
                  if (val.B_PUNGUTAN !== null) {
                    var B_PUNGUTAN = Ext.decode(val.B_PUNGUTAN, true);
                    var GRIDbcout_27_pungutan = popup.query("grid[pid=GRIDbcout_27_pungutan]")[0];
                    Ext.Array.each(B_PUNGUTAN, function (rec) {
                      GRIDbcout_27_pungutan.getStore().add(rec);
                    });
                  }
                  if (val.B_KONTAINER !== null) {
                    var B_KONTAINER = Ext.decode(val.B_KONTAINER, true);
                    var GRIDbcout_27_kontainer = popup.query("grid[pid=GRIDbcout_27_kontainer]")[0];
                    Ext.Array.each(B_KONTAINER, function (rec) {
                      GRIDbcout_27_kontainer.getStore().add(rec);
                    });
                  }
                  if (val.B_KEMASAN !== null) {
                    var B_KEMASAN = Ext.decode(val.B_KEMASAN, true);
                    var GRIDbcout_27_kemasan = popup.query("grid[pid=GRIDbcout_27_kemasan]")[0];
                    Ext.Array.each(B_KEMASAN, function (rec) {
                      GRIDbcout_27_kemasan.getStore().add(rec);
                    });
                  }

                  if (val.B_JAMINAN !== null) {
                    var B_JAMINAN = Ext.decode(val.B_JAMINAN, true);
                    var GRIDbcout_27_jaminan = popup.query("grid[pid=GRIDbcout_27_jaminan]")[0];
                    Ext.Array.each(B_JAMINAN, function (rec) {
                      GRIDbcout_27_jaminan.getStore().add(rec);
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
                    var GRIDbcout_27_barang = popup.query("grid[pid=GRIDbcout_27_barang]")[0];
                    Ext.Array.each(B_BARANG, function (rec) {
                      GRIDbcout_27_barang.getStore().add(rec);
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
  FRMbcout_27_load: function (cmp) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var FRM = cmp.query("form")[0];
      var GRIDkontainer = cmp.query("form grid[pid=GRIDbcout_27_kontainer]")[0];
      var GRIDkemasan = cmp.query("form grid[pid=GRIDbcout_27_kemasan]")[0];
      var GRIDdokumen = cmp.query("form grid[pid=GRIDbcout_27_input_dokumen]")[0];
      var GRIDbarang = cmp.query("form grid[pid=GRIDbcout_27_input_item]")[0];
      GRIDkontainer.getStore().removeAll();
      GRIDkemasan.getStore().removeAll();
      GRIDdokumen.getStore().removeAll();
      GRIDbarang.getStore().removeAll();

      var GRID = Ext.ComponentQuery.query("bcout_27 GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
      var vdt = GRID.getSelectionModel().getSelection()[0].data;
      cmp.setTitle("Edit Dokumen No AJU: " + vdt.NOMOR_AJU);

      var params = Ext.encode({
        method: "proses_edit_dokumen",
        NOMOR_AJU: vdt.NOMOR_AJU,
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "bcout_27/bcout_27", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success === "true") {
          if (val.vheader !== null) {
            var dtheader = Ext.decode(val.vheader, true);
            FRM.getForm().setValues(dtheader);
            FRM.getForm().setValues({
              COMBO_CARA_ANGKUT: dtheader.KODE_CARA_ANGKUT,
            });
          }
          if (val.vkontainer !== null) {
            var dtkontainer = Ext.decode(val.vkontainer, true);
            GRIDkontainer.getStore().add(dtkontainer);
          }
          if (val.vkemasan !== null) {
            var dtkemasan = Ext.decode(val.vkemasan, true);
            GRIDkemasan.getStore().add(dtkemasan);
          }
          if (val.vdokumen !== null) {
            var dtdokumen = Ext.decode(val.vdokumen, true);
            GRIDdokumen.getStore().add(dtdokumen);
          }
          if (val.vbarang !== null) {
            var dtbarang = Ext.decode(val.vbarang, true);
            GRIDbarang.getStore().add(dtbarang);
          }
          if (val.vinvoice !== null) {
            var dtinvoice = Ext.decode(val.vinvoice, true);
            FRM.getForm().setValues({
              INVOICE_NOMOR_DOKUMEN: dtinvoice.NOMOR_DOKUMEN,
              INVOICE_TANGGAL_DOKUMEN: moment(dtinvoice.TANGGAL_DOKUMEN).format("YYYY-MM-DD"),
            });
          }
          if (val.vpackinglist !== null) {
            var dtpackinglist = Ext.decode(val.vpackinglist, true);
            FRM.getForm().setValues({
              NOMOR_PACKING_LIST: dtpackinglist.NOMOR_DOKUMEN,
              PACKING_LIST_TANGGAL_DOKUMEN: moment(dtpackinglist.TANGGAL_DOKUMEN).format("YYYY-MM-DD"),
            });
          }
          if (val.vimpor !== null) {
            var dtimpor = Ext.decode(val.vimpor, true);
            FRM.getForm().setValues({
              IMPOR_NOMOR_DOKUMEN: dtimpor.NOMOR_DOKUMEN,
              IMPOR_TANGGAL_DOKUMEN: moment(dtimpor.TANGGAL_DOKUMEN).format("YYYY-MM-DD"),
            });
          }
          if (val.vlc !== null) {
            var dtlc = Ext.decode(val.vlc, true);
            FRM.getForm().setValues({
              LC_NOMOR_DOKUMEN: dtlc.NOMOR_DOKUMEN,
              LC_TANGGAL_DOKUMEN: moment(dtlc.TANGGAL_DOKUMEN).format("YYYY-MM-DD"),
            });
          }
          if (val.vawb !== null) {
            var dtawb = Ext.decode(val.vawb, true);
            FRM.getForm().setValues({
              AWB_NOMOR_DOKUMEN: dtawb.NOMOR_DOKUMEN,
              AWB_TANGGAL_DOKUMEN: moment(dtawb.TANGGAL_DOKUMEN).format("YYYY-MM-DD"),
            });
          }
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMbcout_27_btcancel_click: function () {
    try {
      var popup = Ext.ComponentQuery.query("FRMbcout_27")[0];
      var GRID = Ext.ComponentQuery.query("bcout_27 GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
      var FRM_MAIN = Ext.ComponentQuery.query("FRMbcout_27 form")[0];
      var MAIN_dtval = FRM_MAIN.getValues(false, false, false, true);
      var me = this;
      Ext.MessageBox.confirm(
        "Konfirmasi hapus dokumen",
        //
        "<b>Syarat untuk Proses Hapus Dokumen BC: </b>" +
        //
        "<ol>" +
        "<li>Dokumen belum terkirim ke Aplikasi CEISA</li>" +
        "<li>Dokumen belum proses Receiving (penerimaan Item/Part)</li>" +
        "</ol>" +
        "<i>" +
        "Pastikan Data Invoice diperiksa kembali di menu Sumber Data" +
        "</i>",

        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "proses_cancel_dokumen",
              NOMOR_AJU: MAIN_dtval.NOMOR_AJU,
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "bcout_27/bcout_27", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success === "true") {
                GRID.getStore().load();
                popup.close();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
              } else {
                popup.close();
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
  FRMbcout_27_btsendtoceisa_click: function () {
    try {
      console.log("send to ceisa");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  edit_detailbarang_click: function (xgrid, rowIndex) {
    try {
      xgrid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      COMP.run.getmodulepopup("FRMbcout_27_item", "TDK.EXIM_AW.bcout_27.FRMbcout_27_item", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  FRMbcout_27_item_load: function (cmp) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var FRM = cmp.query("form")[0];

      var GRID = Ext.ComponentQuery.query("bcout_27 GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
      var vdt = GRID.getSelectionModel().getSelection()[0].data;

      var GRIDitem = Ext.ComponentQuery.query("FRMbcout_27 form grid[pid=GRIDbcout_27_input_item]")[0];
      var vitem = GRIDitem.getSelectionModel().getSelection()[0].data;

      cmp.setTitle("Edit Item Seri Barang: " + vitem.SERI_BARANG + " No AJU: " + vdt.NOMOR_AJU);

      var params = Ext.encode({
        method: "proses_edit_item_dokumen",
        NOMOR_AJU: vdt.NOMOR_AJU,
        SERI_BARANG: vitem.SERI_BARANG,
      });

      var hasil = COMP.run.getservice(vconfig.service_api + "bcout_27/bcout_27", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success === "true") {
          FRM.getForm().setValues(val.data);
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_click: function (btn) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.define("TDK.EXIM_AW.bcout_27.popup_btsearch", {
        extend: "Ext.window.Window",
        alias: "widget.popup_btsearch",
        reference: "popup_btsearch",
        title: btn.vdata.title,
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * btn.vdata.popupwidth,
        height: mainpanel.getHeight() * btn.vdata.popupheight,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_selectsupplier",
            emptyText: "No Matching Records",
            autoScroll: true,
            flex: 1,
            plugins: ["filterfield"],
            viewConfig: {
              enableTextSelection: true,
            },
            store: me.btsearch_store(btn.vdata.modulename),
            columns: me.btsearch_column(btn.vdata.modulename),
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: function (grid, rec) {
                switch (btn.vdata.modulename) {
                  case "kantorasal":
                    var FRM = Ext.ComponentQuery.query("FRMbcout_27 form")[0];
                    var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                    FRM.getForm().setValues({
                      KODE_KANTORNAME: rec.data.URAIAN_KANTOR,
                      KODE_KANTOR: rec.data.KODE_KANTOR,
                    });
                    popup.close();
                    return;
                  case "kantortujuan":
                    var FRM = Ext.ComponentQuery.query("FRMbcout_27 form")[0];
                    var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                    FRM.getForm().setValues({
                      KODE_KANTOR_TUJUANNAME: rec.data.URAIAN_KANTOR,
                      KODE_KANTOR_TUJUAN: rec.data.KODE_KANTOR,
                    });
                    popup.close();
                    return;
                  case "tpbasal":
                    var FRM = Ext.ComponentQuery.query("FRMbcout_27 form")[0];
                    var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                    FRM.getForm().setValues({
                      KODE_JENIS_TPBNAME: rec.data.URAIAN_TUJUAN_TPB,
                      KODE_JENIS_TPB: rec.data.KODE_TUJUAN_TPB,
                    });
                    popup.close();
                    return;
                  case "tpbtujuan":
                    var FRM = Ext.ComponentQuery.query("FRMbcout_27 form")[0];
                    var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                    FRM.getForm().setValues({
                      KODE_TUJUAN_TPBNAME: rec.data.URAIAN_TUJUAN_TPB,
                      KODE_TUJUAN_TPB: rec.data.KODE_TUJUAN_TPB,
                    });
                    popup.close();
                    return;
                  case "tujuanpengiriman27":
                    var FRM = Ext.ComponentQuery.query("FRMbcout_27 form")[0];
                    var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                    FRM.getForm().setValues({
                      KODE_TUJUAN_PENGIRIMANNAME: rec.data.URAIAN_TUJUAN_PENGIRIMAN,
                      KODE_TUJUAN_PENGIRIMAN: rec.data.KODE_TUJUAN_PENGIRIMAN,
                    });
                    popup.close();
                    return;
                  case "valuta":
                    var FRM = Ext.ComponentQuery.query("FRMbcout_27 form")[0];
                    var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                    FRM.getForm().setValues({
                      KODE_VALUTA_NAME: rec.data.URAIAN_VALUTA,
                      KODE_VALUTA: rec.data.KODE_VALUTA,
                    });
                    popup.close();
                    return;
                }
              },
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_btsearch", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_column: function (modulename) {
    try {
      switch (modulename) {
        case "kantorasal":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "KODE KANTOR", dataIndex: "KODE_KANTOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "NAMA KANTOR", dataIndex: "URAIAN_KANTOR", sortable: true, width: 200, filter: { xtype: "textfield" } },
          ];
        case "kantortujuan":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "KODE KANTOR", dataIndex: "KODE_KANTOR", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "NAMA KANTOR", dataIndex: "URAIAN_KANTOR", sortable: true, width: 200, filter: { xtype: "textfield" } },
          ];
        case "tpbasal":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "KODE TPB ASAL", dataIndex: "KODE_TUJUAN_TPB", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "NAMA TPB ASAL", dataIndex: "URAIAN_TUJUAN_TPB", sortable: true, width: 350, filter: { xtype: "textfield" } },
          ];
        case "tpbtujuan":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "KODE TPB TUJUAN", dataIndex: "KODE_TUJUAN_TPB", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "NAMA TPB TUJUAN", dataIndex: "URAIAN_TUJUAN_TPB", sortable: true, width: 350, filter: { xtype: "textfield" } },
          ];
        case "tujuanpengiriman27":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "KODE TUJUAN PENGIRIMAN", dataIndex: "KODE_TUJUAN_PENGIRIMAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "NAMA TUJUAN PENGIRIMAN", dataIndex: "URAIAN_TUJUAN_PENGIRIMAN", sortable: true, width: 350, filter: { xtype: "textfield" } },
          ];
        case "valuta":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "KODE VALUTA", dataIndex: "KODE_VALUTA", sortable: true, width: 100, filter: { xtype: "textfield" } },
            { header: "NAMA VALUTA", dataIndex: "URAIAN_VALUTA", sortable: true, width: 200, filter: { xtype: "textfield" } },
          ];
        default:
          return false;
      }
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_store: function (modulename) {
    try {
      switch (modulename) {
        case "kantorasal":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 20,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "referensi_kantor_pabean/referensi_kantor_pabeans",
              extraParams: {
                method: "read",
                module: "bcout27",
              },
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        case "kantortujuan":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 20,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "referensi_kantor_pabean/referensi_kantor_pabeans",
              extraParams: {
                method: "read",
                module: "bcout27",
              },
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        case "tpbasal":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 20,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "tujuantpb/tujuantpbs",
              extraParams: {
                method: "read",
                module: "bcout27",
              },
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        case "tpbtujuan":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 20,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "tujuantpb/tujuantpbs",
              extraParams: {
                method: "read",
                module: "bcout27",
              },
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        case "tujuanpengiriman27":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 20,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "referensi_tujuan_pengiriman27/referensi_tujuan_pengiriman27s",
              extraParams: {
                method: "read",
                module: "bcout27",
              },
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        case "valuta":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 20,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "valuta/valutas",
              extraParams: {
                method: "read",
                module: "bcout27",
              },
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        default:
          return false;
      }
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  bttambah_dokumen_click: function () {
    try {
      var me = this;

      var griddokumen = Ext.ComponentQuery.query("FRMbcout_27 grid[pid=GRIDbcout_27_input_dokumen]")[0];

      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.define("TDK.EXIM_AW.bcout_27.popup_btadddokumen", {
        extend: "Ext.window.Window",
        alias: "widget.popup_btadddokumen",
        reference: "popup_btadddokumen",
        title: "Tambah Dokumen",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.5,
        height: mainpanel.getHeight() * 0.6,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_btadddokumen",
            emptyText: "No Matching Records",
            autoScroll: true,
            flex: 1,
            plugins: ["filterfield"],
            viewConfig: {
              enableTextSelection: true,
            },
            store: {
              autoLoad: true,
              remoteSort: false,
              remoteFilter: false,
              pageSize: 0,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "referensi_dokumen/referensi_dokumens",
                reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
                },
              },
              listeners: {
                beforeload: function (store, operation, eOpts) {
                  var params = [
                    { property: "KODE_DOKUMEN!=", value: "380" },
                  ];
                  operation.setParams({
                    keywhere: Ext.encode(params),
                  });
                },
              },
            },
            columns: [
              { header: "KODE", dataIndex: "KODE_DOKUMEN", sortable: true, width: 65, filter: { xtype: "textfield" } },
              { header: "TIPE", dataIndex: "TIPE_DOKUMEN", sortable: true, width: 65, filter: { xtype: "textfield" } },
              { header: "URAIAN", dataIndex: "URAIAN_DOKUMEN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: function (grid, rec) {
                try {
                  var griddokumen = Ext.ComponentQuery.query("FRMbcout_27 grid[pid=GRIDbcout_27_input_dokumen]")[0];

                  var rec = {
                    KODE_JENIS_DOKUMEN: rec.data.KODE_DOKUMEN,
                    NOMOR_DOKUMEN: "XXXXX",
                    TANGGAL_DOKUMEN: moment(new Date()).format("YYYY-MM-DD"),
                    URAIAN_DOKUMEN: rec.data.URAIAN_DOKUMEN,
                  };
                  griddokumen.getStore().add(rec);
                  var popup = Ext.ComponentQuery.query("popup_btadddokumen")[0];
                  popup.close();
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_btadddokumen", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btupdate_click: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcout_27")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcout_27 gri0d[pid=GRIDbcout_27]")[0];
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
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcout_27")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
      FRM = MAIN_FRM.query("form")[0];

      var GRIDbcout_27_pengangkut = MAIN_FRM.query("grid[pid=GRIDbcout_27_pengangkut]")[0];
      var STpengangkut = GRIDbcout_27_pengangkut.getStore().getData();
      var DATA_pengangkut = [];
      STpengangkut.each(function (rec) {
        rec.set("EDS_NOMOR_AJU", vdt.NOMOR_AJU);
        DATA_pengangkut.push(rec.data);
      });

      var GRIDbcout_27_kontainer = MAIN_FRM.query("grid[pid=GRIDbcout_27_kontainer]")[0];
      var STkontainer = GRIDbcout_27_kontainer.getStore().getData();
      var DATA_kontainer = [];
      STkontainer.each(function (rec) {
        rec.set("EDS_NOMOR_AJU", vdt.NOMOR_AJU);
        DATA_kontainer.push(rec.data);
      });

      var GRIDbcout_27_kemasan = MAIN_FRM.query("grid[pid=GRIDbcout_27_kemasan]")[0];
      var STkemasan = GRIDbcout_27_kemasan.getStore().getData();
      var DATA_kemasan = [];
      STkemasan.each(function (rec) {
        rec.set("EDS_NOMOR_AJU", vdt.NOMOR_AJU);
        DATA_kemasan.push(rec.data);
      });

      var GRIDbcout_27_pungutan = MAIN_FRM.query("grid[pid=GRIDbcout_27_pungutan]")[0];
      var STpungutan = GRIDbcout_27_pungutan.getStore().getData();
      var DATA_pungutan = [];
      STpungutan.each(function (rec) {
        rec.set("EDS_NOMOR_AJU", vdt.NOMOR_AJU);
        DATA_pungutan.push(rec.data);
      });

      var GRIDbcout_27_jaminan = MAIN_FRM.query("grid[pid=GRIDbcout_27_jaminan]")[0];
      var STjaminan = GRIDbcout_27_jaminan.getStore().getData();
      var DATA_jaminan = [];
      STjaminan.each(function (rec) {
        rec.set("EDS_NOMOR_AJU", vdt.NOMOR_AJU);
        DATA_jaminan.push(rec.data);
      });

      var GRIDbcout_27_dokumen = MAIN_FRM.query("grid[pid=GRIDbcout_27_dokumen]")[0];
      var STdokumen = GRIDbcout_27_dokumen.getStore().getData();
      var DATA_dokumen = [];
      STdokumen.each(function (rec) {
        rec.set("TANGGAL_DOKUMEN", moment(rec.data.TANGGAL_DOKUMEN).format("YYYY-MM-DD"));
        rec.set("EDS_NOMOR_AJU", vdt.NOMOR_AJU);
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
      vdt.TANGGAL_BC11 = vdt.TANGGAL_BC11 ? moment(vdt.TANGGAL_BC11).format("YYYY-MM-DD") : null;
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
            var hasil = COMP.run.getservice(vconfig.service_api + "bcout_27/bcout_27", params, "POST", me.var_global.jwt);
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
  old__btget_from_portal: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcout_27")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      /*
      if (vdt.POSTINGSTATUS === "OPEN") {
        COMP.TipToast.toast("Error", "Lakukan proses kunci perubahan lebih dulu sebelum send to portal", { cls: "danger", delay: 2000 });
        return false;
      }*/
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
            /*var hasil = COMP.run.getservice(vconfig.service_api + "bcin_40/bcin_40", params, "POST", me.var_global.jwt);*/
            var hasil = COMP.run.getservice(vconfig.service_portal + "main/testStatus", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {

              var val = Ext.decode(content, true);
              console.log(val);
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
  old_btsendportal_click: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcout_27")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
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
              VBCTYPE: vdt.KODE_DOKUMEN_PABEAN,
              method: "sendToPortal",
              //module: "SEND_PORTAL",
              VNOMORAJU: vdt.NOMOR_AJU,
              VIDCOMPANY: "aw",
            });
            /*var hasil = COMP.run.getservice(vconfig.service_api + "bcin_40/bcin_40", params, "POST", me.var_global.jwt);*/
            var hasil = COMP.run.getservice(vconfig.service_portal + "main/testSend", params, "POST", me.var_global.jwt);

            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              //console.log(val);
              if (val.success == "true") {
                MAIN_FRM.close();
                GRID.getStore().load();
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });

              } else {
var mmessage = Ext.decode(val.message,true) ; 
                var formattedMessages = mmessage.message; 
Ext.Array.each(mmessage, function(msg) {
    formattedMessages = msg + '<br/>' ; 
});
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
                      xtype: 'component',
                      html: '<div style="white-space:pre-wrap">' + formattedMessages + '</div>'
                    }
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
  old_sendportal_json: function (cmp) {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcout_27")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.FRMjson_layout_27", {
        nvdata: MAIN_FRM.nvdata,
      });
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btcancel_click: function () {
    try {
      var me = this;
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbcout_27")[0];
      var GRID = Ext.ComponentQuery.query("GRIDbcout_27 grid[pid=GRIDbcout_27]")[0];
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
              VHEADER: Ext.encode(vdt),
              VENTITAS: "[]",
              VDOKUMEN: "[]",
              VPENGANGKUT: "[]",
              VKEMASAN: "[]",
              VKONTAINER: "[]",
              VBARANG: "[]",
              VBARANGTARIF: "[]",
              VPUNGUTAN: "[]",
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "bcout_27/bcout_27", params, "POST", me.var_global.jwt);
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
});
