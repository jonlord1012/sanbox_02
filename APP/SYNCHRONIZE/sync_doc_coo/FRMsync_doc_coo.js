var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_coo.FRMsync_doc_coo", {
  extend: "Ext.window.Window",
  alias: "widget.FRMsync_doc_coo",
  reference: "FRMsync_doc_coo",
  title: "Proses Dokumen Draft",
  modal: true,
  closeAction: "destroy",
  centered: true,
  //y: -110,
  controller: "Csync_doc_coo",
  width: mainpanel.getWidth() * 0.6,
  height: mainpanel.getHeight() * 0.8,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  items: [
    {
      xtype: "form",
      layout: { type: "vbox", pack: "start", align: "stretch" },
      height: 190,
      border: false,
      frame: false,
      bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
      fieldDefaults: {
        labelAlign: "left",
        labelWidth: 90,
        margin: "5 0 0 10",
      },
      items: [
        {
          xtype: "fieldset",
          title: "Dokumen Info",
          width: "600",
          margin: "5 5 5 5",
          padding: "5 5 5 5",
          items: [
            {
              xtype: "container",
              layout: "hbox",
              items: [
                {
                  xtype: "combobox",
                  name: "BC_TYPE",
                  fieldLabel: "Dokumen BC",
                  width: 200,
                  displayField: "MODE_NAME",
                  valueField: "MODE_CODE",
                  fieldCls: "fieldinput",
                  allowBlank: false,
                  queryMode: "local",
                  forceSelection: true,
                  typeAhead: true,
                  minChars: 0,
                  anyMatch: true,
                  store: {
                    autoLoad: true,
                    remoteSort: true,
                    remoteFilter: true,
                    pageSize: 17,
                    fields: ["MODE_CODE", "MODE_NAME"],
                    proxy: {
                      type: "ajax",
                      disableCaching: false,
                      noCache: false,
                      headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                      actionMethods: { read: "POST" },
                      url: vconfig.service_api + "sync_doc_coo/sync_doc_coos",
                      extraParams: {
                        method: "list_bc",
                      },
                      reader: {
                        type: "json",
                        rootProperty: "Rows",
                        totalProperty: "TotalRows",
                        successProperty: "success",
                      },
                    },
                  },
                },
              ],
            },
            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "textfield", width: 160, name: "VENDOR", fieldCls: "fieldinput", readOnly: true, hidden: true },
                { xtype: "textfield", width: 160, fieldLabel: "Vendor/Supplier", name: "KODE_INTERNAL", fieldCls: "fieldinput", readOnly: true },
                { xtype: "textfield", width: 350, name: "NAMA", fieldCls: "fieldinput", readOnly: true },
                {
                  xtype: "button",
                  pid: "btsearch",
                  margin: "5 5 5 5",
                  icon: vconfig.getstyle + "icon/search.ico",
                  tooltip: "search",
                  handler: function () {
                    try {
                      var me = this;
                      var GRIDsupplier = Ext.create("TDK.SYNCHRONIZE.sync_doc_coo.GRIDsupplier", {
                        listeners: {
                          itemdblClick: function (cmp, rec) {
                            try {
                              var vdt = rec.data;
                              if (vdt.NAMA === "" || vdt.NAMA === null) {
                                COMP.TipToast.toast("Error", "Informasi Vendor/Supplier tidak lengkap", { cls: "danger", delay: 2000 });
                                return false;
                              }
                              if (vdt.ALAMAT === "" || vdt.ALAMAT === null) {
                                COMP.TipToast.toast("Error", "Informasi Vendor/Supplier tidak lengkap", { cls: "danger", delay: 2000 });
                                return false;
                              }
                              if (vdt.KODE_NEGARA === "" || vdt.KODE_NEGARA === null) {
                                COMP.TipToast.toast("Error", "Informasi Vendor/Supplier tidak lengkap", { cls: "danger", delay: 2000 });
                                return false;
                              }
                              var FRM = me.up("form");
                              FRM.getForm().setValues({
                                VENDOR: vdt.VENDOR,
                                KODE_INTERNAL: vdt.KODE_INTERNAL,
                                NAMA: vdt.NAMA,
                                ALAMAT: vdt.ALAMAT,
                                KODE_NEGARA: vdt.KODE_NEGARA,
                              });
                              var MAIN_page = me.up("window");
                              var GRID = MAIN_page.query("grid[pid=GRIDinvoice_dokumen_draft]")[0];
                              GRID.getStore().removeAll();
                              GRID.getStore().commitChanges();
                              popup.close();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      });
                      var popup = Ext.create(
                        "Ext.window.Window",
                        {
                          alias: "widget.popup_supplier",
                          reference: "popup_supplier",
                          title: "Pilih Vendor/Supplier",
                          modal: true,
                          closeAction: "destroy",
                          centered: true,
                          //y: -110,
                          width: mainpanel.getWidth() * 0.8,
                          height: mainpanel.getHeight() * 0.6,
                          layout: { type: "fit", pack: "start", align: "stretch" },
                          bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
                          items: [{ xtype: GRIDsupplier }],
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
              items: [{ xtype: "textarea", width: 500, fieldLabel: "Alamat", name: "ALAMAT", fieldCls: "fieldlock", readOnly: true }],
            },
            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "textfield", width: 150, fieldLabel: "Negara", name: "KODE_NEGARA", fieldCls: "fieldlock", readOnly: true },
                { xtype: "displayfield", width: 200, name: "NAMA_NEGARA" },
              ],
            },
          ],
        },
      ],
    },
    {
      xtype: "grid",
      pid: "GRIDinvoice_dokumen_draft",
      emptyText: "No Matching Records",
      autoScroll: true,
      padding: "5 5 5 5",
      flex: 1,
      store: {
        fields: [
          { name: "KODE_JENIS_DOKUMEN", type: "string" },
          { name: "NOMOR_DOKUMEN", type: "string" },
          { name: "TANGGAL_DOKUMEN", type: "string" },
          { name: "URAIAN_DOKUMEN", type: "string" },
          { name: "CARA_BAYAR", type: "string" },
        ],
      },
      plugins: ["filterfield"],
      viewConfig: {
        enableTextSelection: true,
      },
      columns: [
        {
          xtype: "actioncolumn",
          width: 35,
          align: "center",
          menuDisabled: true,
          sortable: false,
          items: [
            {
              icon: vconfig.getstyle + "icon/delete.ico",
              tooltip: "Hapus Data",
              handler: function (xgrid, rowIndex, colIndex, e, a, rec) {
                try {
                  console.log(rec);
                  Ext.MessageBox.confirm(
                    "Konfirmasi",
                    "Konfirmasi Hapus Dokumen:" + rec.data.NOMOR_DOKUMEN,
                    function (button) {
                      if (button === "yes") {
                        xgrid.getStore().removeAt(rowIndex);
                        xgrid.getStore().commitChanges();
                      }
                    },
                    this
                  );
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
          ],
        },
        { header: "KODE", dataIndex: "KODE_JENIS_DOKUMEN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "INVOICE", dataIndex: "NOMOR_DOKUMEN", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "TANGGAL", dataIndex: "TANGGAL_DOKUMEN", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "CARA_BAYAR", dataIndex: "CARA_BAYAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "URAIAN", dataIndex: "URAIAN_DOKUMEN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
      ],
      tbar: [
        "-",
        //
        {
          xtype: "button",
          pid: "btsearch_invoice",
          text: "Pilih Invoice",
          icon: vconfig.getstyle + "icon/search.ico",
          tooltip: "Pilih Invoice",
          handler: "btsearch_invoice_click",
          handler: function (cmp) {
            try {
              var me = this;
              var MAIN_frm = this.up("window");
              var FRM = MAIN_frm.query("form")[0];
              var GRIDdata = MAIN_frm.query("grid[pid=GRIDinvoice_dokumen_draft]")[0];
              var vdt = FRM.getValues(false, false, false, true);
              if (vdt.BC_TYPE === null || vdt.BC_TYPE === "") {
                COMP.TipToast.toast("Error", "Pilih Type BC lebih dulu", { cls: "danger", delay: 2000 });
                return false;
              }
              if (vdt.KODE_INTERNAL === "") {
                COMP.TipToast.toast("Error", "Pilih Vendor/Supplier lebih dulu ", { cls: "danger", delay: 2000 });
                return false;
              }
              var GRIDinvoice = Ext.create("TDK.SYNCHRONIZE.sync_doc_coo.GRIDinvoice", {
                store: {
                  autoLoad: true,
                  remoteSort: false,
                  remoteFilter: false,
                  pageSize: 0,
                  fields: [
                    { name: "VENDOR", type: "string" },
                    { name: "KODE_DOKUMEN", type: "string" },
                    { name: "INVOICE_NO", type: "string" },
                    { name: "INVOICE_DATE", type: "string" },
                    { name: "CARA_BAYAR", type: "string" },
                    { name: "MAPPING_PART", type: "int" },
                  ],
                  proxy: {
                    type: "ajax",
                    disableCaching: false,
                    noCache: false,
                    headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                    actionMethods: { read: "POST" },
                    url: vconfig.service_api + "sync_doc_coo/sync_doc_coos",
                    reader: {
                      type: "json",
                      rootProperty: "Rows",
                      totalProperty: "TotalRows",
                      successProperty: "success",
                    },
                  },
                  listeners: {
                    beforeload: function (store, operation, eOpts) {
                      try {
                        operation.setParams({
                          method: "read_invoice_draft",
                          KODE_INTERNAL: vdt.KODE_INTERNAL,
                          VENDOR: vdt.VENDOR,
                        });
                      } catch (ex) {
                        COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                      }
                    },
                  },
                },
              });
              var popup = Ext.create(
                "Ext.window.Window",
                {
                  alias: "widget.popup_invoice",
                  reference: "popup_invoice",
                  title: "Pilih Invoice",
                  modal: true,
                  closeAction: "destroy",
                  centered: true,
                  //y: -110,
                  width: mainpanel.getWidth() * 0.8,
                  height: mainpanel.getHeight() * 0.6,
                  layout: { type: "fit", pack: "start", align: "stretch" },
                  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
                  items: [{ xtype: GRIDinvoice }],
                  dockedItems: [
                    {
                      xtype: "toolbar",
                      dock: "top",
                      items: [
                        //
                        { xtype: "tbspacer", width: 5 },
                        {
                          xtype: "button",
                          pid: "btpilihinvoice",
                          text: "Pilih Invoice",
                          icon: vconfig.getstyle + "icon/check.ico",
                          tooltip: "Pilih Invoice",
                          cls: "fontblack-button",
                          handler: function (cmp) {
                            try {
                              var sm = GRIDinvoice.getSelectionModel();
                              var rs = sm.getSelection();
                              if (rs.length < 1) {
                                COMP.TipToast.toast("Error", "Pilih Invoice lebih dulu", { cls: "danger", delay: 2000 });
                                return false;
                              }
                              Ext.each(rs, function (item) {
                                var dtselect = item.data;
                                var check_item = GRIDdata.getStore().findRecord("INVOICE_NO", dtselect.INVOICE_NO);
                                if (!check_item) {
                                  GRIDdata.getStore().add({
                                    KODE_JENIS_DOKUMEN: "380",
                                    NOMOR_DOKUMEN: dtselect.INVOICE_NO,
                                    TANGGAL_DOKUMEN: dtselect.INVOICE_DATE,
                                    URAIAN_DOKUMEN: "INVOICE",
                                    CARA_BAYAR: dtselect.CARA_BAYAR,
                                  });
                                }
                              });
                              GRIDdata.getStore().commitChanges();
                              popup.close();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                        "-",
                      ],
                      // other options....
                    },
                  ],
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
  dockedItems: [
    {
      xtype: "toolbar",
      dock: "top",
      items: [
        //
        { xtype: "tbspacer", width: 5 },
        { xtype: "button", pid: "btsavedraft", text: "Simpan Dokumen Draft", icon: vconfig.getstyle + "icon/save.ico", tooltip: "Save Dokumen Draft", handler: "btsavedraft_click", cls: "fontblack-button" },
        "-",
      ],
      // other options....
    },
  ],
});
