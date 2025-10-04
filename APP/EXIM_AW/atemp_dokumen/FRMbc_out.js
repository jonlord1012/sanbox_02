var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.EXIM_AW.atemp_dokumen.FRMbc_out", {
  extend: "Ext.window.Window",
  alias: "widget.FRMbc_out",
  reference: "FRMbc_out",
  requires: [
    //
    "TDK.EXIM_AW.atemp_dokumen.Catemp_bcout",
    "TDK.EXIM_AW.atemp_dokumen.GRIDpengangkut",
    "TDK.EXIM_AW.atemp_dokumen.GRIDkontainer",
    "TDK.EXIM_AW.atemp_dokumen.GRIDkemasan",
    "TDK.EXIM_AW.atemp_dokumen.GRIDdokumen",
    "TDK.EXIM_AW.atemp_dokumen.GRIDentitas",
    "TDK.EXIM_AW.atemp_dokumen.GRIDjaminan",
    "TDK.EXIM_AW.atemp_dokumen.GRIDbank_devisa",
    "TDK.EXIM_AW.atemp_dokumen.GRIDbahan_baku",
    "TDK.EXIM_AW.atemp_dokumen.GRIDbahan_baku_tarif",
    "TDK.EXIM_AW.atemp_dokumen.GRIDpungutan",
    "TDK.EXIM_AW.atemp_dokumen.GRIDbarang",
    "TDK.EXIM_AW.atemp_dokumen.GRIDbarang_tarif",
    "TDK.EXIM_AW.atemp_dokumen.GRIDkesiapan_barang",
    "TDK.EXIM_AW.atemp_dokumen.referensi.combo_cara_bayar",
    "TDK.EXIM_AW.atemp_dokumen.referensi.combo_kode_dokumen",
    "TDK.EXIM_AW.atemp_dokumen.referensi.combo_bendera",
    "TDK.EXIM_AW.atemp_dokumen.referensi.combo_kode_kemasan",
    "TDK.EXIM_AW.atemp_dokumen.referensi.combo_tipe_kontainer",
    "TDK.EXIM_AW.atemp_dokumen.referensi.combo_jenis_kontainer",
    "TDK.EXIM_AW.atemp_dokumen.referensi.combo_jenis_jaminan",
  ],
  controller: "Catemp_bcout",
  closeAction: "destroy",
  modal: true,
  centered: true,
  bodyPadding: "5 5 5 5",
  width: mainpanel.getWidth() * 0.98,
  height: mainpanel.getHeight() * 0.9,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  items: [
    {
      xtype: "form",
      border: false,
      frame: false,
      autoScroll: true,
      flex: 1,
      fieldDefaults: {
        labelAlign: "left",
        labelWidth: 85,
        margin: "5 10 0 0",
      },
      items: [
        {
          xtype: "panel",
          layout: { type: "hbox", pack: "start", align: "stretch" },
          border: false,
          frame: false,
          padding: "0 10 5 10",
          items: [
            {
              xtype: "container",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              flex: 1,
              padding: "0 0 0 10",
              items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  flex: 1,
                  items: [
                    { xtype: "textfield", fieldLabel: "Asal Data", name: "ASALDATA", labelWidth: 60, width: 200, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", fieldLabel: "Nik", name: "NIK", labelWidth: 30, width: 200, fieldCls: "fieldlock", readOnly: true },
                  ],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  flex: 1,
                  items: [
                    { xtype: "textfield", fieldLabel: "User Input", name: "CREATE_USER", labelWidth: 60, width: 200, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", fieldLabel: "Tgl Input", name: "CREATE_DATE", labelWidth: 60, width: 200, fieldCls: "fieldlock", readOnly: true },
                  ],
                },
              ],
            },

            {
              xtype: "container",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              flex: 1,
              padding: "0 0 0 10",
              items: [
                {
                  xtype: "container",
                  layout: { type: "hbox", pack: "start", align: "stretch" },
                  items: [
                    { xtype: "textfield", fieldLabel: "Seri Dokumen", name: "SERI", labelWidth: 80, width: 170, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", fieldLabel: "Kode Dokumen", name: "KODEDOKUMENPABEAN", labelWidth: 80, labelAlign: "right", width: 185, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", fieldLabel: "Sumber Data", name: "MODE_SOURCE", labelWidth: 80, labelAlign: "right", width: 185, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", name: "ID_COMPANY", labelAlign: "right", flex: 1, fieldCls: "fieldlock", readOnly: true },
                  ],
                },
                {
                  xtype: "container",
                  layout: { type: "hbox", pack: "start", align: "stretch" },
                  items: [
                    { xtype: "textfield", fieldLabel: "Status", name: "POSTINGSTATUS", labelWidth: 80, width: 170, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", fieldLabel: "Posting User", name: "POSTINGUSER", labelWidth: 80, labelAlign: "right", width: 185, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", fieldLabel: "Posting Date", name: "POSTINGDATE", labelWidth: 80, labelAlign: "right", width: 185, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "numberfield", name: "ID", labelAlign: "right", flex: 1, fieldCls: "fieldlock", readOnly: true },
                    { xtype: "textfield", name: "EDS_ID_HEADER", labelAlign: "right", flex: 1, fieldCls: "fieldlock", hidden: true },
                    { xtype: "textfield", name: "EDS_NOMOR_AJU", labelAlign: "right", flex: 1, fieldCls: "fieldlock", hidden: true },
                    { xtype: "textfield", name: "EDS_SA_NO", labelAlign: "right", flex: 1, fieldCls: "fieldlock", hidden: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          xtype: "panel",
          flex: 1,
          border: false,
          frame: false,
          layout: "hbox",
          margin: "5 5 5 5",
          items: [
            //
            {
              xtype: "panel",
              padding: "5 5 5 5",
              flex: 1,
              border: false,
              frame: false,
              items: [
                {
                  xtype: "fieldset",
                  padding: "0 5 5 5",
                  layout: "vbox",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 350, fieldLabel: "Nomor Aju", name: "NOMORAJU", fieldCls: "fieldinput", readOnly: true },
                        { xtype: "datefield", labelWidth: 80, width: 190, fieldLabel: "Tanggal Aju", name: "TANGGALAJU", fieldCls: "fieldinput", format: "Y-m-d", readOnly: false },
                      ],
                    },

                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 350, fieldLabel: "Nomor Daftar", name: "NOMORDAFTAR", fieldCls: "fieldinput", readOnly: false },
                        { xtype: "datefield", labelWidth: 80, width: 190, fieldLabel: "Tanggal Daftar", name: "TANGGALDAFTAR", fieldCls: "fieldinput", format: "Y-m-d", readOnly: false },
                      ],
                    },
                    {
                      xtype: "displayfield",
                      value: "------------------------------------------------------------------------------------------------------------------------------------",
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 350, fieldLabel: "Nama TTD", name: "NAMATTD", fieldCls: "fieldinput", readOnly: false },
                        { xtype: "textfield", labelWidth: 80, width: 230, fieldLabel: "Jabatan TTD", name: "JABATANTTD", fieldCls: "fieldinput", readOnly: false },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [{ xtype: "textfield", labelWidth: 120, width: 350, fieldLabel: "Kota TTD", name: "KOTATTD", fieldCls: "fieldinput", readOnly: false }],
                    },
                  ],
                },
                //==========================================================================
                // AREA ENTITAS
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Entitas",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_entitas",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [{ xtype: "GRIDentitas" }],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_entitas",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Entitas",
                              pid: "btentitas",
                              vdata: {
                                gridpid: "GRIDentitas",
                                title: "Edit Data Entitas",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // AREA PENGANGKUT
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Pengangkut",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_pengangkut",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [{ xtype: "GRIDpengangkut" }],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_pengangkut",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Pengangkut",
                              pid: "btpengangkut",
                              vdata: {
                                gridpid: "GRIDpengangkut",
                                title: "Edit Data Pengangkut",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // AREA PELABUHAN MUAT BONGKAR
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Pelabuhan Muat & Bongkar",
                  layout: "vbox",
                  flex: 1,
                  padding: "0 5 5 5",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",
                      margin: "5 0 0 0",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 220, fieldLabel: "Pelabuhan Muat", name: "KODEPELMUAT", fieldCls: "fieldlock", readOnly: true },
                        { xtype: "textfield", width: 200, name: "KODE_PEL_MUATNAME", fieldCls: "fieldlock", readOnly: true },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          margin: "5 0 0 0",
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "Search Pelabuhan Muat",
                          handler: function () {
                            try {
                              var me = this;
                              var FRM = me.up("form");
                              var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_pelabuhan", {});
                              var popup_pelabuhan = popup.query("grid[pid=popup_pelabuhan]")[0];
                              popup_pelabuhan.on(
                                "itemdblclick",
                                function (xgrid, rec) {
                                  FRM.getForm().setValues({
                                    KODE_PEL_MUAT: rec.data.KODE_PELABUHAN,
                                    KODE_PEL_MUATNAME: rec.data.URAIAN_PELABUHAN,
                                  });
                                  popup.close();
                                },
                                this
                              );
                              return popup.show();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      margin: "5 0 0 0",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 220, fieldLabel: "Pelabuhan Bongkar", name: "KODEPELBONGKAR", fieldCls: "fieldlock", readOnly: true },
                        { xtype: "textfield", width: 200, name: "KODE_PEL_BONGKARNAME", fieldCls: "fieldlock", readOnly: true },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          margin: "5 0 0 0",
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "Search Pelabuhan Bongkar",
                          handler: function () {
                            try {
                              var me = this;
                              var FRM = me.up("form");
                              var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_pelabuhan", {});
                              var popup_pelabuhan = popup.query("grid[pid=popup_pelabuhan]")[0];
                              popup_pelabuhan.on(
                                "itemdblclick",
                                function (xgrid, rec) {
                                  FRM.getForm().setValues({
                                    KODE_PEL_BONGKAR: rec.data.KODE_PELABUHAN,
                                    KODE_PEL_BONGKARNAME: rec.data.URAIAN_PELABUHAN,
                                  });
                                  popup.close();
                                },
                                this
                              );
                              return popup.show();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      margin: "5 0 0 0",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 220, fieldLabel: "Pelabuhan Ekspor", name: "KODEPELEKSPOR", fieldCls: "fieldlock", readOnly: true },
                        { xtype: "textfield", width: 200, name: "KODE_PEL_EKSPORNAME", fieldCls: "fieldlock", readOnly: true },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          margin: "5 0 0 0",
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "Search Pelabuhan Ekspor",
                          handler: function () {
                            try {
                              var me = this;
                              var FRM = me.up("form");
                              var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_pelabuhan", {});
                              var popup_pelabuhan = popup.query("grid[pid=popup_pelabuhan]")[0];
                              popup_pelabuhan.on(
                                "itemdblclick",
                                function (xgrid, rec) {
                                  FRM.getForm().setValues({
                                    KODE_PEL_EKSPOR: rec.data.KODE_PELABUHAN,
                                    KODE_PEL_EKSPORNAME: rec.data.URAIAN_PELABUHAN,
                                  });
                                  popup.close();
                                },
                                this
                              );
                              return popup.show();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      margin: "5 0 0 0",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 220, fieldLabel: "Pelabuhan Tujuan", name: "KODEPELTUJUAN", fieldCls: "fieldlock", readOnly: true },
                        { xtype: "textfield", width: 200, name: "KODE_PEL_TUJUANNAME", fieldCls: "fieldlock", readOnly: true },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          margin: "5 0 0 0",
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "Search Pelabuhan Tujuan",
                          handler: function () {
                            try {
                              var me = this;
                              var FRM = me.up("form");
                              var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_pelabuhan", {});
                              var popup_pelabuhan = popup.query("grid[pid=popup_pelabuhan]")[0];
                              popup_pelabuhan.on(
                                "itemdblclick",
                                function (xgrid, rec) {
                                  FRM.getForm().setValues({
                                    KODE_PEL_TUJUAN: rec.data.KODE_PELABUHAN,
                                    KODE_PEL_TUJUANNAME: rec.data.URAIAN_PELABUHAN,
                                  });
                                  popup.close();
                                },
                                this
                              );
                              return popup.show();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // AREA KONTAINER
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Kontainer",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_kontainer",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 190,
                      items: [{ xtype: "GRIDkontainer" }],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_kontainer",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Kontainer",
                              pid: "btkontainer",
                              vdata: {
                                gridpid: "GRIDkontainer",
                                title: "Edit Data Kontainer",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // JUMLAH JENIS KEMASAN
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Jumlah dan jenis kemasan",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_kemasan",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [{ xtype: "GRIDkemasan" }],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_kemasan",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Kemasan",
                              pid: "btkemasan",
                              vdata: {
                                gridpid: "GRIDkemasan",
                                title: "Edit Data Kemasan",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // AREA JAMINAN
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Jaminan",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_entitas",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [{ xtype: "GRIDjaminan" }],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_jaminan",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Jaminan",
                              pid: "btjaminan",
                              vdata: {
                                gridpid: "GRIDjaminan",
                                title: "Edit Data Jaminan",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // BANK DEVISA
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Bank Devisa",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_bank_devisa",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [{ xtype: "GRIDbank_devisa" }],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_bank_devisa",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Bank Devisa",
                              pid: "btbank_devisa",
                              vdata: {
                                gridpid: "GRIDbank_devisa",
                                title: "Edit Data Bank Devisa",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // KESIAPAN BARANG
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Kesiapan Barang",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_kesiapan_barang",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [{ xtype: "GRIDkesiapan_barang" }],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_kesiapan_barang",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Kesiapan Barang",
                              pid: "btkesiapan_barang",
                              vdata: {
                                gridpid: "GRIDkesiapan_barang",
                                title: "Edit Data Kesiapan Barang",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            { xtype: "tbspacer", width: 10 },
            {
              xtype: "panel",
              flex: 1,
              padding: "5 5 5 5",
              border: false,
              frame: false,
              items: [
                {
                  xtype: "fieldset",
                  height: 325,
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "container",
                      layout: "vbox",
                      items: [
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "Kantor", name: "KODEKANTOR", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", width: 350, name: "KODE_KANTORNAME", fieldCls: "fieldlock", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "kantor",
                                title: "Pilih Kantor",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Kantor",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_kantor", {});
                                  var popup_kantor = popup.query("grid[pid=popup_kantor]")[0];
                                  popup_kantor.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        KODE_KANTOR: rec.data.KODE_KANTOR,
                                        KODE_KANTORNAME: rec.data.URAIAN_KANTOR,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "Kantor Muat", name: "KODEKANTORMUAT", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", width: 350, name: "KODE_KANTOR_MUATNAME", fieldCls: "fieldlock", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "kantormuat",
                                title: "Pilih Kantor Muat",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Kantor Muat",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_kantor", {});
                                  var popup_kantor = popup.query("grid[pid=popup_kantor]")[0];
                                  popup_kantor.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        KODE_KANTOR_MUAT: rec.data.KODE_KANTOR,
                                        KODE_KANTOR_MUATNAME: rec.data.URAIAN_KANTOR,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "Kantor Ekspor", name: "KODEKANTOREKSPOR", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", width: 350, name: "KODE_KANTOR_EKSPORNAME", fieldCls: "fieldlock", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "kantorekspor",
                                title: "Pilih Kantor Ekspor",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Kantor Ekspor",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_kantor", {});
                                  var popup_kantor = popup.query("grid[pid=popup_kantor]")[0];
                                  popup_kantor.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        KODE_KANTOR_EKSPOR: rec.data.KODE_KANTOR,
                                        KODE_KANTOR_EKSPORNAME: rec.data.URAIAN_KANTOR,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "Kantor Tujuan", name: "KODEKANTORTUJUAN", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", width: 350, name: "KODE_KANTOR_TUJUANNAME", fieldCls: "fieldlock", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "kantortujuan",
                                title: "Pilih Kantor Tujuan",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Kantor Tujuan",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_kantor", {});
                                  var popup_kantor = popup.query("grid[pid=popup_kantor]")[0];
                                  popup_kantor.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        KODE_KANTOR_TUJUAN: rec.data.KODE_KANTOR,
                                        KODE_KANTOR_TUJUANNAME: rec.data.URAIAN_KANTOR,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "Jenis Ekspor", name: "JENISEKSPOR", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", width: 350, name: "JENIS_EKSPORNAME", fieldCls: "fieldlock", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "jenisekspor",
                                title: "Pilih Jenis Ekspor",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Jenis Ekspor",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_jenis_ekspor", {});
                                  var popup_jenis_ekspor = popup.query("grid[pid=popup_jenis_ekspor]")[0];
                                  popup_jenis_ekspor.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        JENIS_EKSPOR: rec.data.KODE_JENIS_EKSPOR,
                                        JENIS_EKSPORNAME: rec.data.URAIAN_EKSPOR,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "Kategori Ekspor", name: "KATEGORIEKSPOR", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", width: 350, name: "KATEGORI_EKSPORNAME", fieldCls: "fieldlock", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "kategoriekspor",
                                title: "Pilih Kategori Ekspor",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Kategori Ekspor",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_jenis_ekspor", {});
                                  var popup_jenis_ekspor = popup.query("grid[pid=popup_jenis_ekspor]")[0];
                                  popup_jenis_ekspor.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        KATEGORI_EKSPOR: rec.data.KODE_JENIS_EKSPOR,
                                        KATEGORI_EKSPORNAME: rec.data.URAIAN_EKSPOR,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "Jenis TPB", name: "KODEJENISTPB", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", width: 350, name: "KODE_JENIS_TPBNAME", fieldCls: "fieldlock", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "jenistpb",
                                title: "Pilih Jenis TPB",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Jenis TPB",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_tpb", {});
                                  var popup_tpb = popup.query("grid[pid=popup_tpb]")[0];
                                  popup_tpb.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        KODE_JENIS_TPB: rec.data.KODE_TUJUAN_TPB,
                                        KODE_JENIS_TPBNAME: rec.data.URAIAN_TUJUAN_TPB,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "Tujuan TPB", name: "KODETUJUANTPB", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", width: 350, name: "KODE_TUJUAN_TPBNAME", fieldCls: "fieldlock", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "tujuantpb",
                                title: "Pilih Tujuan TPB",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Tujuan TPB",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_tpb", {});
                                  var popup_tpb = popup.query("grid[pid=popup_tpb]")[0];
                                  popup_tpb.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        KODE_TUJUAN_TPB: rec.data.KODE_TUJUAN_TPB,
                                        KODE_TUJUAN_TPBNAME: rec.data.URAIAN_TUJUAN_TPB,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 100, width: 200, fieldLabel: "Tujuan Pengiriman", name: "KODETUJUANPENGIRIMAN", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", width: 350, name: "KODE_TUJUAN_PENGIRIMANNAME", fieldCls: "fieldlock", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "tujuanpengiriman",
                                title: "Pilih Tujuan Pengiriman",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Tujuan Pengiriman",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_tujuan_pengiriman", {});
                                  var popup_tujuan_pengiriman = popup.query("grid[pid=popup_tujuan_pengiriman]")[0];
                                  popup_tujuan_pengiriman.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        KODE_TUJUAN_PENGIRIMAN: rec.data.KODE_TUJUAN_PENGIRIMAN,
                                        KODE_TUJUAN_PENGIRIMANNAME: rec.data.URAIAN_TUJUAN_PENGIRIMAN,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: "fieldset",
                  title: "Dokumen",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "container",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      height: 100,
                      items: [
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            //
                            {
                              xtype: "combo_cara_bayar",
                              name: "KODE_CARA_BAYAR",
                              fieldLabel: "Kode Incoterm",
                              labelWidth: 120,
                              width: 200,
                              displayField: "KODE_HARGA",
                              valueField: "KODE_HARGA",
                              fieldCls: "fieldinput",
                              allowBlank: false,
                              queryMode: "local",
                              forceSelection: true,
                              typeAhead: true,
                              minChars: 0,
                              anyMatch: true,
                            },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            //
                            { xtype: "textfield", labelWidth: 120, width: 200, fieldLabel: "Kode Lokasi Bayar", name: "KODELOKASIBAYAR", fieldCls: "fieldinput", readOnly: false },
                            { xtype: "textfield", labelWidth: 80, width: 160, fieldLabel: "Kode Pembayar", name: "KODEPEMBAYAR", fieldCls: "fieldinput", readOnly: false },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "textfield", labelWidth: 120, width: 200, fieldLabel: "Tempat Penimbunan", name: "KODETPS", fieldCls: "fieldlock", readOnly: true },
                            { xtype: "textfield", width: 270, name: "KODE_TPS_NAME", fieldCls: "fieldlock", readOnly: false },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              margin: "5 5 5 5",
                              vdata: {
                                modulename: "tempatpenimbunan",
                                title: "Pilih Tempat Penimbunan",
                                popupwidth: 0.7,
                                popupheight: 0.7,
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search Tempat Penimbunan",
                              handler: function () {
                                try {
                                  var me = this;
                                  var FRM = me.up("form");
                                  var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_tps", {});
                                  var popup_tps = popup.query("grid[pid=popup_tps]")[0];
                                  popup_tps.on(
                                    "itemdblclick",
                                    function (xgrid, rec) {
                                      FRM.getForm().setValues({
                                        KODE_TPS: rec.data.KODE_TPS,
                                        KODE_TPS_NAME: rec.data.URAIAN_TPS,
                                      });
                                      popup.close();
                                    },
                                    this
                                  );
                                  return popup.show();
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          ],
                        },
                      ],
                    },
                    //==========================================================================
                    // AREA DOKUMEN
                    //==========================================================================
                    {
                      xtype: "container",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      height: 210,
                      padding: "5 5 5 5",
                      flex: 1,
                      items: [
                        {
                          xtype: "panel",
                          pid: "panel_dokumen",
                          layout: { type: "vbox", pack: "start", align: "stretch" },
                          flex: 1,
                          height: 210,
                          items: [{ xtype: "GRIDdokumen" }],
                          dockedItems: [
                            {
                              xtype: "toolbar",
                              pid: "toolbar_dokumen",
                              height: 30,
                              dock: "top",
                              items: [
                                {
                                  xtype: "button",
                                  text: "Edit Data Dokumen",
                                  pid: "btdokumen",
                                  vdata: {
                                    gridpid: "GRIDdokumen",
                                    title: "Edit Data Dokumen",
                                  },
                                  icon: vconfig.getstyle + "icon/display.ico",
                                  tooltip: "Tambah Data Baru",
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: "fieldset",
                  title: "Amount",
                  height: 327,
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 200, fieldLabel: "Valuta", name: "KODEVALUTA", fieldCls: "fieldlock", readOnly: true },
                        { xtype: "textfield", width: 250, name: "KODE_VALUTA_NAME", fieldCls: "fieldlock", readOnly: false },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          margin: "5 0 0 0",
                          vdata: {
                            modulename: "kodevaluta",
                            title: "Pilih Valuta",
                            popupwidth: 0.7,
                            popupheight: 0.7,
                          },
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "search Valuta",
                          handler: function () {
                            try {
                              var me = this;
                              var FRM = me.up("form");
                              var popup = Ext.create("TDK.EXIM_AW.atemp_dokumen.referensi.popup_valuta", {});
                              var popup_valuta = popup.query("grid[pid=popup_valuta]")[0];
                              popup_valuta.on(
                                "itemdblclick",
                                function (xgrid, rec) {
                                  FRM.getForm().setValues({
                                    KODE_VALUTA: rec.data.KODE_VALUTA,
                                    KODE_VALUTA_NAME: rec.data.URAIAN_VALUTA,
                                  });
                                  popup.close();
                                },
                                this
                              );
                              return popup.show();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "vbox",
                      items: [
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "currencyfield", labelWidth: 120, width: 250, fieldLabel: "Fob", name: "FOB", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 230, fieldLabel: "Ndpbm", name: "NDPBM", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "currencyfield", labelWidth: 120, width: 250, fieldLabel: "Cif", name: "CIF", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 230, fieldLabel: "Cif Rupiah", name: "CIF_RUPIAH", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "currencyfield", labelWidth: 120, width: 250, fieldLabel: "Harga Penyerahan", name: "HARGAPENYERAHAN", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 230, fieldLabel: "Nilai Barang", name: "NILAIBARANG", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "currencyfield", labelWidth: 120, width: 250, fieldLabel: "Uang Muka", name: "UANGMUKA", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 230, fieldLabel: "VD", name: "VD", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "currencyfield", labelWidth: 120, width: 250, fieldLabel: "Biaya Tambahan", name: "BIAYATAMBAHAN", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 230, fieldLabel: "Nilai Jasa", name: "NILAIJASA", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "currencyfield", labelWidth: 120, width: 220, fieldLabel: "Biaya Pengurang", name: "BIAYAPENGURANG", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 150, fieldLabel: "Volume", name: "VOLUME", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 150, fieldLabel: "Disclaimer", name: "DISCLAIMER", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "currencyfield", labelWidth: 120, width: 220, fieldLabel: "Flag Curah", name: "FLAGCURAH", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 150, fieldLabel: "Flag Migas", name: "FLAGMIGAS", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 150, fieldLabel: "Nilai Maklon", name: "NILAIMAKLON", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                          ],
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            { xtype: "currencyfield", labelWidth: 120, width: 220, fieldLabel: "Freight", name: "FREIGHT", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 150, fieldLabel: "Bruto", name: "BRUTO", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                            { xtype: "currencyfield", labelWidth: 60, width: 150, fieldLabel: "Netto", name: "NETTO", fieldCls: "fieldinput", readOnly: false, hideTrigger: true },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // AREA PUNGUTAN
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Pungutan",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_entitas",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [{ xtype: "GRIDpungutan" }],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_pungutan",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Pungutan",
                              pid: "btpungutan",
                              vdata: {
                                gridpid: "GRIDpungutan",
                                title: "Edit Data Pungutan",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // AREA BARANG TARIF
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Dokumen Barang Tarif",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_barang_tarif",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [
                        {
                          xtype: "GRIDbarang_tarif",
                          columns: {
                            defaults: {
                              hidden: false,
                              filter: { xtype: "textfield" },
                              menuDisabled: true,
                            },
                            items: [
                              { header: "SERI BARANG", dataIndex: "SERIBARANG", width: 80 },
                              { header: "KODE PUNGUTAN", dataIndex: "KODEPUNGUTAN", width: 100 },
                              { header: "KODE TARIF", dataIndex: "KODETARIF", width: 100 },
                              {
                                header: "TARIF",
                                dataIndex: "TARIF",
                                width: 100,
                                editor: { xtype: "numberfield" },
                                align: "right",
                                editor: { xtype: "numberfield" },
                                renderer: function (value) {
                                  var text = Ext.util.Format.number(value, "0,000.00/i");
                                  return text;
                                },
                              },
                              { header: "KODE FASILITAS", dataIndex: "KODEFASILITAS", width: 120 },
                              {
                                header: "TARIF FASILITAS",
                                dataIndex: "TARIFFASILITAS",
                                width: 120,
                                editor: { xtype: "numberfield" },
                                align: "right",
                                editor: { xtype: "numberfield" },
                                renderer: function (value) {
                                  var text = Ext.util.Format.number(value, "0,000.00/i");
                                  return text;
                                },
                              },
                            ],
                          },
                        },
                      ],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_barang_tarif",
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Barang Tarif",
                              pid: "btbarang_tarif",
                              vdata: {
                                gridpid: "GRIDbarang_tarif",
                                title: "Edit Data Barang Tarif",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Edit Data",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // BAHAN BAKU TARIF
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Bahan Baku Tarif",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_bahan_baku_tarif",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [
                        {
                          xtype: "GRIDbahan_baku_tarif",
                          columns: {
                            defaults: {
                              hidden: false,
                              filter: { xtype: "textfield" },
                              menuDisabled: true,
                            },
                            items: [
                              { header: "SERI BARANG", dataIndex: "SERIBARANG", width: 80 },
                              { header: "KODE PUNGUTAN", dataIndex: "KODEPUNGUTAN", width: 100 },
                              { header: "KODE TARIF", dataIndex: "KODETARIF", width: 100 },
                              {
                                header: "TARIF",
                                dataIndex: "TARIF",
                                width: 100,
                                editor: { xtype: "numberfield" },
                                align: "right",
                                editor: { xtype: "numberfield" },
                                renderer: function (value) {
                                  var text = Ext.util.Format.number(value, "0,000.00/i");
                                  return text;
                                },
                              },
                              { header: "KODE FASILITAS", dataIndex: "KODEFASILITAS", width: 120 },
                              { header: "TARIF FASILITAS", dataIndex: "TARIFFASILITAS", width: 120, editor: { xtype: "numberfield" } },
                              {
                                header: "NILAI BAYAR",
                                dataIndex: "NILAIBAYAR",
                                width: 120,
                                editor: { xtype: "numberfield" },
                                align: "right",
                                editor: { xtype: "numberfield" },
                                renderer: function (value) {
                                  var text = Ext.util.Format.number(value, "0,000.00/i");
                                  return text;
                                },
                              },

                              {
                                header: "JUMLAH SATUAN",
                                dataIndex: "JUMLAHSATUAN",
                                width: 100,
                                editor: { xtype: "numberfield" },
                                align: "right",
                                editor: { xtype: "numberfield" },
                                renderer: function (value) {
                                  var text = Ext.util.Format.number(value, "0,000.00/i");
                                  return text;
                                },
                              },
                            ],
                          },
                        },
                      ],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_bahan_baku_tarif",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Bahan Baku Tarif",
                              pid: "btbahan_baku_tarif",
                              vdata: {
                                gridpid: "GRIDbahan_baku_tarif",
                                title: "Edit Data Bahan Baku Tarif",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },

                //==========================================================================
                // AREA BARANG
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Barang",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_barang",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [
                        {
                          xtype: "GRIDbarang",
                          columns: {
                            defaults: {
                              hidden: false,
                              filter: { xtype: "textfield" },
                              menuDisabled: true,
                            },
                            items: [
                              { header: "SERI", dataIndex: "SERIBARANG", width: 60 },
                              { header: "KODE BARANG", dataIndex: "KODEBARANG", width: 100 },
                              { header: "URAIAN", dataIndex: "URAIAN", flex: 1 },
                              {
                                header: "JUMLAH SATUAN",
                                dataIndex: "JUMLAHSATUAN",
                                width: 100,
                                align: "right",
                                renderer: function (value) {
                                  var text = value === null ? 0 : Ext.util.Format.number(parseInt(value), "0,000/i");
                                  return text;
                                },
                              },
                              { header: "KODE SATUAN", dataIndex: "KODESATUAN", width: 100 },
                            ],
                          },
                        },
                      ],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_barang",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Barang",
                              pid: "btbarang",
                              vdata: {
                                gridpid: "GRIDbarang",
                                title: "Edit Data Barang",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                //==========================================================================
                // BAHAN BAKU
                //==========================================================================
                {
                  xtype: "fieldset",
                  title: "Bahan Baku",
                  layout: "anchor",
                  padding: "5 5 5 5",
                  items: [
                    {
                      xtype: "panel",
                      pid: "panel_bahan_baku",
                      layout: { type: "vbox", pack: "start", align: "stretch" },
                      flex: 1,
                      height: 200,
                      items: [
                        {
                          xtype: "GRIDbahan_baku",
                          columns: {
                            defaults: {
                              hidden: false,
                              filter: { xtype: "textfield" },
                              menuDisabled: true,
                            },
                            items: [
                              { header: "SERI BARANG", dataIndex: "SERIBARANG", width: 80 },
                              { header: "SERI BAHAN BAKU", dataIndex: "SERIBAHANBAKU", width: 80 },
                              { header: "KODE ASAL BAHAN BAKU", dataIndex: "KODEASALBAHANBAKU", width: 120 },
                              { header: "HS", dataIndex: "HS", width: 80 },
                              { header: "KODE BARANG", dataIndex: "KODEBARANG", width: 120 },
                              { header: "TIPE", dataIndex: "TIPE", width: 100 },

                              { header: "KODE SATUAN", dataIndex: "KODESATUAN", width: 100 },

                              { header: "NOMOR AJU", dataIndex: "EDS_NOMOR_AJU", width: 80 },
                            ],
                          },
                        },
                      ],
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          pid: "toolbar_bahan_baku",
                          height: 30,
                          dock: "top",
                          items: [
                            {
                              xtype: "button",
                              text: "Edit Data Bahan Baku",
                              pid: "btbahan_baku",
                              vdata: {
                                gridpid: "GRIDbahan_baku",
                                title: "Edit Data Bahan Baku",
                              },
                              icon: vconfig.getstyle + "icon/display.ico",
                              tooltip: "Tambah Data Baru",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            { xtype: "tbspacer", width: 10 },
          ],
        },
      ],
    },
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      pid: "toolbar_FRMbcin_23",
      height: 30,
      dock: "top",
      items: [
        { xtypeL: "tbspacer", width: 5 },
        { xtype: "button", text: "Cancel Dokumen", id: "btcancel_dokumen", pid: "btcancel_dokumen", icon: vconfig.getstyle + "icon/delete.ico", tooltip: "Cancel Dokumen BC 27", handler: "nbtcancel" },
        { xtype: "button", text: "Update Dokumen", id: "btsimpan_draft", pid: "btsimpan_draft", icon: vconfig.getstyle + "icon/save.gif", tooltip: "Proses Update Dokumen BC 27", handler: "nbtsave" },
        { xtype: "button", text: "Approve Inventory", id: "btposting_click", pid: "btposting_click", icon: vconfig.getstyle + "icon/lock.png", tooltip: "Proses Lock Dokumen BC 27", handler: "nbtposting" },
        "-",
        { xtype: "button", text: "Get Respon", id: "btget_from_portal", pid: "btget_from_portal", icon: vconfig.getstyle + "icon/down.ico", tooltip: "Sinkronisasi Dokumen dari Aplikasi Portal Ceisa 4.0", handler: "nbtfrom_portal" },
        "-",
        { xtype: "button", text: "Send To Portal", id: "btsendportal_click", pid: "btsendportal_click", icon: vconfig.getstyle + "icon/up.ico", tooltip: "Kirim Dokumen Ke Portal Ceisa 4.0", handler: "nbtsendportal" },
      ],
      // other options....
    },
  ],
});
