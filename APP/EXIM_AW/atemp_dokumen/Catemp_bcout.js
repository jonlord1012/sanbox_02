Ext.define("TDK.EXIM_AW.atemp_dokumen.Catemp_bcout", {
  extend: "Ext.app.ViewController",
  alias: "controller.Catemp_bcout",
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
    var text = value === null ? 0 : Ext.util.Format.number(value, "0,000.00/i");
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
      var me = this;
      var FRMmain = me.getView();
      var btentitas = FRMmain.query("button[pid=btentitas]")[0];
      var btpengangkut = FRMmain.query("button[pid=btpengangkut]")[0];
      var btkontainer = FRMmain.query("button[pid=btkontainer]")[0];
      var btkemasan = FRMmain.query("button[pid=btkemasan]")[0];
      var btdokumen = FRMmain.query("button[pid=btdokumen]")[0];
      var btjaminan = FRMmain.query("button[pid=btjaminan]")[0];
      var btbank_devisa = FRMmain.query("button[pid=btbank_devisa]")[0];
      var btpungutan = FRMmain.query("button[pid=btpungutan]")[0];
      var btbahan_baku = FRMmain.query("button[pid=btbahan_baku]")[0];
      var btbahan_baku_tarif = FRMmain.query("button[pid=btbahan_baku_tarif]")[0];
      var btbarang = FRMmain.query("button[pid=btbarang]")[0];
      var btkesiapan_barang = FRMmain.query("button[pid=btkesiapan_barang]")[0];
      var btbarang_tarif = FRMmain.query("button[pid=btbarang_tarif]")[0];
      btentitas.on("click", this.popup_edit_dokumen, this);
      btpengangkut.on("click", this.popup_edit_dokumen, this);
      btkontainer.on("click", this.popup_edit_dokumen, this);
      btkemasan.on("click", this.popup_edit_dokumen, this);
      btdokumen.on("click", this.popup_edit_dokumen, this);
      btjaminan.on("click", this.popup_edit_dokumen, this);
      btbank_devisa.on("click", this.popup_edit_dokumen, this);
      btpungutan.on("click", this.popup_edit_dokumen, this);
      btkesiapan_barang.on("click", this.popup_edit_dokumen, this);
      btbahan_baku.on("click", this.popup_edit_dokumen, this);
      btbahan_baku_tarif.on("click", this.popup_edit_dokumen, this);
      btbarang.on("click", this.popup_edit_dokumen, this);
      btbarang_tarif.on("click", this.popup_edit_dokumen, this);

      this.nafterrender();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  popup_edit_dokumen: function (cmp) {
    try {
      var me = this;
      var bthidden_addbarang = true;
      var nwidth, nheight, ncomponent_type;
      switch (cmp.pid) {
        case "btbarang":
          nwidth = mainpanel.getWidth() * 0.95;
          nheight = mainpanel.getHeight() * 0.95;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
          };
          break;
        case "btbahan_baku_tarif":
          nwidth = mainpanel.getWidth() * 0.7;
          nheight = mainpanel.getHeight() * 0.6;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
          };
          break;
        case "btbahan_baku":
          nwidth = mainpanel.getWidth() * 0.6;
          nheight = mainpanel.getHeight() * 0.6;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
          };
          break;
        case "btbarang_tarif":
          nwidth = mainpanel.getWidth() * 0.95;
          nheight = mainpanel.getHeight() * 0.95;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
          };
          break;
        case "btdokumen":
          nwidth = mainpanel.getWidth() * 0.4;
          nheight = mainpanel.getHeight() * 0.7;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
            plugins: [
              {
                ptype: "rowediting", // Plugin untuk row editing
                clicksToEdit: 1,
                autoCancel: true,
              },
              {
                ptype: "filterfield", // Plugin untuk filter field
              },
            ],
            listeners: {
              afterrender: function (grid) {
                grid.down("#actioncolumn").show();
              },
            },
          };
          bthidden_addbarang = false;
          break;

        case "btkontainer":
          nwidth = mainpanel.getWidth() * 0.45;
          nheight = mainpanel.getHeight() * 0.7;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
            plugins: [
              {
                ptype: "rowediting", // Plugin untuk row editing
                clicksToEdit: 1,
                autoCancel: true,
              },
            ],
            listeners: {
              afterrender: function (grid) {
                grid.down("#actioncolumn").show();
              },
            },
          };
          bthidden_addbarang = false;
          break;
        case "btjaminan":
          nwidth = mainpanel.getWidth() * 0.6;
          nheight = mainpanel.getHeight() * 0.7;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
            plugins: [
              {
                ptype: "rowediting", // Plugin untuk row editing
                clicksToEdit: 1,
                autoCancel: true,
              },
              {
                ptype: "filterfield", // Plugin untuk filter field
              },
            ],
            listeners: {
              afterrender: function (grid) {
                grid.down("#actioncolumn").show();
              },
            },
          };
          bthidden_addbarang = false;
          break;
        case "btjaminan":
          nwidth = mainpanel.getWidth() * 0.6;
          nheight = mainpanel.getHeight() * 0.7;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
            plugins: [
              {
                ptype: "rowediting", // Plugin untuk row editing
                clicksToEdit: 1,
                autoCancel: true,
              },
              {
                ptype: "filterfield", // Plugin untuk filter field
              },
            ],
            listeners: {
              afterrender: function (grid) {
                grid.down("#actioncolumn").show();
              },
            },
          };
          bthidden_addbarang = false;
          break;
        case "btkemasan":
          nwidth = mainpanel.getWidth() * 0.4;
          nheight = mainpanel.getHeight() * 0.7;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
            plugins: [
              {
                ptype: "rowediting", // Plugin untuk row editing
                clicksToEdit: 1,
                autoCancel: true,
              },
            ],
            listeners: {
              afterrender: function (grid) {
                grid.down("#actioncolumn").show();
              },
            },
          };
          bthidden_addbarang = false;
          break;
        case "btpengangkut":
          nwidth = mainpanel.getWidth() * 0.4;
          nheight = mainpanel.getHeight() * 0.7;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
            plugins: [
              {
                ptype: "rowediting", // Plugin untuk row editing
                clicksToEdit: 1,
                autoCancel: true,
              },
            ],
            listeners: {
              afterrender: function (grid) {
                grid.down("#actioncolumn").show();
              },
            },
          };
          bthidden_addbarang = false;
          break;

        case "btbank_devisa":
          nwidth = mainpanel.getWidth() * 0.5;
          nheight = mainpanel.getHeight() * 0.7;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
            plugins: [
              {
                ptype: "rowediting", // Plugin untuk row editing
                clicksToEdit: 1,
                autoCancel: true,
              },
            ],
            listeners: {
              afterrender: function (grid) {
                grid.down("#actioncolumn").show();
              },
            },
          };
          bthidden_addbarang = false;
          break;

        default:
          nwidth = mainpanel.getWidth() * 0.6;
          nheight = mainpanel.getHeight() * 0.7;
          ncomponent_type = {
            xtype: cmp.vdata.gridpid,
            listeners: {
              afterrender: function (grid) {
                grid.down("#actioncolumn").show();
              },
            },
          };
      }
      var FRMmain = cmp.up("window");
      var popup = Ext.create("Ext.window.Window", {
        alias: "widget.popup_edit",
        reference: "popup_edit",
        closeAction: "destroy",
        modal: true,
        centered: true,
        bodyPadding: "5 5 5 5",
        width: nwidth,
        height: nheight,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        title: cmp.vdata.title,
        nvdata: FRMmain.nvdata,
        items: [
          {
            xtype: "form",
            layout: "vbox",
            layout: { type: "vbox", pack: "start", align: "stretch" },
            height: 70,
            border: false,
            fieldDefaults: {
              labelAlign: "left",
              labelWidth: 85,
              margin: "5 10 0 0",
            },
            items: [
              {
                xtype: "container",
                layout: "hbox",
                items: [
                  { xtype: "textfield", labelWidth: 120, width: 350, fieldLabel: "Nomor Aju", name: "NOMOR_AJU", fieldCls: "fieldinput", readOnly: true, value: FRMmain.nvdata.NOMOR_AJU },
                  { xtype: "datefield", labelWidth: 80, width: 190, fieldLabel: "Tanggal Aju", name: "TANGGAL_AJU", fieldCls: "fieldinput", format: "Y-m-d", readOnly: true, value: FRMmain.nvdata.TANGGAL_AJU },
                ],
              },
              {
                xtype: "container",
                layout: "hbox",
                items: [
                  { xtype: "textfield", labelWidth: 120, width: 350, fieldLabel: "Nomor Daftar", name: "NOMOR_DAFTAR", fieldCls: "fieldinput", readOnly: true, value: FRMmain.nvdata.NOMOR_DAFTAR },
                  { xtype: "datefield", labelWidth: 80, width: 190, fieldLabel: "Tanggal Daftar", name: "TANGGAL_DAFTAR", fieldCls: "fieldinput", format: "Y-m-d", readOnly: true, value: FRMmain.nvdata.TANGGAL_DAFTAR },
                ],
              },
            ],
          },
          {
            xtype: "panel",
            layout: { type: "vbox", pack: "start", align: "stretch" },
            flex: 1,
            items: ncomponent_type,
            dockedItems: [
              {
                xtype: "toolbar",
                pid: "toolbar_add_item",
                height: 30,
                dock: "top",
                items: [
                  {
                    xtype: "button",
                    pid: "btadd_item_dokumen",
                    text: "Tambah Data",
                    hidden: bthidden_addbarang,
                    icon: vconfig.getstyle + "icon/new.ico",
                    tooltip: "Tambah Data",
                    handler: function (cmp) {
                      try {
                        var FRMmain = cmp.up("window");
                        var GRID = FRMmain.query("grid")[0];
                        var store = GRID.getStore();
                        var rowEditingPlugin = GRID.findPlugin("rowediting");

                        // Data awal yang akan disisipkan
                        var newRecord = { TANGGAL: new Date() };

                        store.insert(0, newRecord);

                        rowEditingPlugin.on("edit", function (editor, e) {
                          // Ambil kolom yang ada pada record
                          var columns = GRID.getColumnManager().getColumns();
                          var changes = e.newValues;

                          // Hanya set kolom yang ada di record
                          columns.forEach(function (column) {
                            var columnName = column.dataIndex;
                            if (changes.hasOwnProperty(columnName)) {
                              e.record.set(columnName, changes[columnName]);
                            }
                          });

                          e.record.commit();
                        });

                        rowEditingPlugin.startEdit(0, 0);

                        rowEditingPlugin.on("edit", me.proses_save_data, me);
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
      });
      return popup.show();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  proses_save_data: function (btn, e) {
    try {
      var popup = btn.cmp.up("window");
      var GRID = popup.query("grid")[0];
      var store = GRID.getStore();

      // Collect all records in the store
      var vdata_edit = [];
      store.getData().each(function (record) {
        vdata_edit.push(record.data);
      });

      // Gather values from the form
      var FRM = popup.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);

      // Prepare data for saving
      var vdata = {
        ID: e.record.data.ID,
        // Include other necessary fields if applicable
        ...e.newValues,
        NIK: vdt.NIK,
      };

      // Confirmation dialog
      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi simpan data",
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_edit",
              module: "EDIT_" + GRID.pid,
              vheader: Ext.encode(vdata),
              vdata: Ext.encode(vdata_edit),
            });

            var hasil = COMP.run.getservice(vconfig.service_api + "atemp_bcout/atemp_bcout", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];
              if (val.success === "true") {
                COMP.TipToast.msgbox("Success", val.message, { cls: "success", delay: 2000 });
                GRID.getStore().load(); // Reload the grid to reflect changes
              } else {
                COMP.TipToast.msgbox("Error", val.message, { cls: "danger", delay: 2000 });
              }
            }, this);
          }
        },
        this
      );
    } catch (ex) {
      COMP.TipToast.msgbox("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  nafterrender: function (cmp) {
    try {
      var me = this.getView();
      var vdt = me.nvdata;
      var FRM = me.query("form")[0];

      var params = Ext.encode({
        method: "process_edit",
        module: "LOAD_DATA",
        vheader: Ext.encode(vdt),
        vdata: Ext.encode(vdt),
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
            B_HEADER.CREATE_DATE = B_HEADER.CREATE_DATE === null ? "" : moment(B_HEADER.CREATE_DATE).format("YYYY-MM-DD HH:mm:ss");
            B_HEADER.VD = B_HEADER.VD || 0;
            B_HEADER.UANGMUKA = B_HEADER.UANGMUKA || 0;
            B_HEADER.BRUTO = B_HEADER.BRUTO || 0;
            B_HEADER.NETTO = B_HEADER.NETTO || 0;

            FRM.getForm().setValues(B_HEADER);

            if (B_HEADER.KODE_DOKUMEN_PABEAN === "23" || B_HEADER.KODE_DOKUMEN_PABEAN === "40") {
              FRM.query("textfield[name=NOMOR_AJU]")[0].setReadOnly(false);
            } else {
              FRM.query("textfield[name=NOMOR_AJU]")[0].setReadOnly(false);
            }
          }
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  nbtcancel: function (cmp) {
    try {
      var me = this;
      var FRMmain = cmp.up("window");
      var GRID = FRMmain.vmodulebc.query("grid")[0];
      var FRM = FRMmain.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);

      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Cancel Dokumen:" + vdt.NOMOR_AJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_edit",
              module: "CANCEL_DOKUMEN",
              vheader: Ext.encode(vdt),
              vdata: Ext.encode(vdt),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];
              if (val.success === "true") {
                FRMmain.close();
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
  nbtsave: function (cmp) {
    try {
      var me = this;
      var FRMmain = cmp.up("window");
      var GRID = FRMmain.vmodulebc.query("grid")[0];
      FRM = FRMmain.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      vdt.MODULSAVE = "SAVE";
      if (vdt.POSTINGSTATUS !== "OPEN") {
        COMP.TipToast.toast("Error", "Dokumen sudah di Posting tidak bisa dilakukan perubahan kembali", { cls: "danger", delay: 2000 });
        return false;
      }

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
              vheader: Ext.encode(vdt),
              vdata: Ext.encode(vdt),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];
              if (val.success === "true") {
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                FRMmain.close();
                GRID.getStore().load();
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
  nbtposting: function (cmp) {
    try {
      var me = this;
      var FRMmain = cmp.up("window");
      var GRID = FRMmain.vmodulebc.query("grid")[0];

      FRM = FRMmain.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      vdt.MODULSAVE = "POSTING";
      if (vdt.POSTINGSTATUS !== "OPEN") {
        COMP.TipToast.toast("Error", "Dokumen sudah di Posting tidak bisa dilakukan perubahan kembali", { cls: "danger", delay: 2000 });
        return false;
      }

      vdt.TANGGALBC11 = vdt.TANGGALBC11 ? moment(vdt.TANGGALBC11).format("YYYY-MM-DD") : null;
      vdt.TANGGALAJU = vdt.TANGGALAJU ? moment(vdt.TANGGALAJU).format("YYYY-MM-DD") : null;
      vdt.TANGGALDAFTAR = vdt.TANGGALDAFTAR ? moment(vdt.TANGGALDAFTAR).format("YYYY-MM-DD") : null;
      vdt.TABLE_NAME = FRMmain.nvdata.TABLE_NAME;
      Ext.MessageBox.confirm(
        "Konfirmasi Update",
        "Konfirmasi Approve Inventory Dokumen:" + vdt.NOMORAJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_edit",
              module: "UPDATE_DOKUMEN",
              vheader: Ext.encode(vdt),
              vdata: Ext.encode(vdt),

            });
            var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];
              if (val.success === "true") {
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                FRMmain.close();
                GRID.getStore().load();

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
      var MAIN_FRM = Ext.ComponentQuery.query("FRMbc_out")[0];
      //var GRID = Ext.ComponentQuery.query("GRIDbcout_23 grid[pid=GRIDbcout_23]")[0];
      FRM = MAIN_FRM.query("form")[0];
      var vdt = FRM.getValues(false, false, false, true);
      var statusPosting = vdt.POSTINGSTATUS;
      if (statusPosting === "OPEN") {
        COMP.TipToast.toast("Error", "Lakukan proses kunci perubahan lebih dulu sebelum send to portal", { cls: "danger", delay: 2000 });
        statusPosting = "POSTING";
        //return false;
      }
      console.log(vdt);
      Ext.MessageBox.confirm(
        "Konfirmasi Send To Portal",
        "Konfirmasi Pengiriman ke Portal, Dokumen:" + vdt.EDS_NOMOR_AJU,
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "process_sendportal",
              module: "SEND_PORTAL",
              VNOMORAJU: vdt.EDS_NOMOR_AJU,
              vheader: Ext.encode(vdt),
              vdata: Ext.encode(vdt),
            });
            var hasil = COMP.run.getservice(vconfig.service_portal + "main/sendToPortal", params, "POST", localStorage.getItem("ST_NJC_JWT"));

            //var hasil = COMP.run.getservice(vconfig.service_api + "atemp_dokumen/atemp_dokumen", params, "POST", localStorage.getItem("ST_NJC_JWT"));
            hasil.then(function (content) {
              var val = Ext.decode(content, true)[0];

              if (val.success === "true") {
                console.log(val);
                MAIN_FRM.close();
                GRID.getStore().load();
                COMP.TipToast.toast("Success", Ext.decode(val.data.message), { cls: "success", delay: 3000 });
              } else {
                console.log(Ext.decode(val.data));
                var formattedMessages = val.message.message.join('<br>');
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
});
