Ext.define("TDK.SYNCHRONIZE.sync_doc_kurir23.dokumen_draft.FRMdokumen_draft", {
  extend: "Ext.form.Panel",
  alias: "widget.FRMdokumen_draft",
  reference: "FRMdokumen_draft",
  frame: false,
  border: true,
  autoScroll: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  fieldDefaults: {
    labelAlign: "left",
    labelWidth: 90,
    margin: "0 10 5 0",
  },
  items: [
    {
      xtype: "form",
      layout: { type: "vbox", pack: "start", align: "stretch" },
      flex: 1,
      bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
      fieldDefaults: {
        labelAlign: "right",
        labelWidth: 90,
        margin: "5 0 0 10", 
      },
      items: [
        {
          xtype: "container",
          layout: { type: "hbox", pack: "start", align: "stretch" },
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
                      name: "CBO_BC",
                      fieldLabel: "Dokumen BC",
                      labelWidth: 90,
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
                          url: vconfig.service_api + "sync_doc_kurir23/sync_doc_kurir23s",
                          extraParams: {
                            method: "read_draft_bc",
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
                    { xtype: "textfield", labelWidth: 90, width: 160, fieldLabel: "Vendor/Supplier", name: "KODE_INTERNAL", fieldCls: "fieldinput", readOnly: true },
                    { xtype: "textfield", width: 350, name: "NAMA", fieldCls: "fieldinput", readOnly: true },
                    {
                      xtype: "button",
                      pid: "btsearch",
                      margin: "5 5 5 5",
                      vdata: {
                        modulename: "supplier",
                        title: "Pilih Supplier",
                        popupwidth: 0.7,
                        popupheight: 0.7,
                      },
                      icon: vconfig.getstyle + "icon/search.ico",
                      tooltip: "search",
                    },
                  ],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [{ xtype: "textarea", labelWidth: 90, width: 500, labelAlign: "right", fieldLabel: "Alamat", name: "ALAMAT", fieldCls: "fieldlock", readOnly: true }],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", labelWidth: 90, width: 150, labelAlign: "right", fieldLabel: "Negara", name: "KODE_NEGARA", fieldCls: "fieldlock", readOnly: true },
                    { xtype: "displayfield", labelWidth: 10, width: 200, name: "NAMA_NEGARA" },
                  ],
                },
              ],
            },
          ],
        },
        {
          xtype: "container",
          flex: 1,
          height: 260,
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "grid",
              pid: "GRIDinvoice_dokumen_draft",
              emptyText: "No Matching Records",
              autoScroll: true,
              padding: "5 5 5 5",
              flex: 1,
              store: {
                autoLoad: true,
                remoteSort: true,
                remoteFilter: true,
                pageSize: 15,
                proxy: {
                  type: "ajax",
                  disableCaching: false,
                  noCache: false,
                  headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                  actionMethods: { read: "POST" },
                  url: vconfig.service_api + "sync_doc_lp/sync_doc_lps",
                  extraParams: {
                   //
                  },
                  reader: {
                    type: "json",
                    rootProperty: "Rows",
                    totalProperty: "TotalRows",
                    successProperty: "success",
                  },
                },
                listeners: {
                 //
                },
              },
              plugins: ["filterfield" ],
              viewConfig: {
                enableTextSelection: true,
              },
              columns: [
                { xtype: "rownumberer", width: 40 },
                { header: "KODE", dataIndex: "KODE_JENIS_DOKUMEN", sortable: true, width: 50, filter: { xtype: "textfield" } },
                {
                  header: "NOMOR",
                  dataIndex: "NOMOR_DOKUMEN",
                  sortable: true,
                  width: 150,
                  filter: { xtype: "textfield" },
                  editor: {
                    xtype: "textfield",
                    allowBlank: false,
                  },
                },
                {
                  header: "TGL",
                  dataIndex: "TANGGAL_DOKUMEN",
                  sortable: true,
                  width: 90,
                  filter: { xtype: "textfield" },
                  editor: {
                    xtype: "datefield",
                    allowBlank: false,
                    format: "Y-m-d",
                  },
                  renderer: function (val) {
                    return moment(val).format("YYYY-MM-DD");
                  },
                },
                { header: "URAIAN", dataIndex: "URAIAN_DOKUMEN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
                {
                  xtype: "actioncolumn",
                  width: 25,
                  menuDisabled: true,
                  sortable: false,
                  items: [
                    {
                      icon: vconfig.getstyle + "icon/delete.ico",
                      handler: function (grid, rowIndex, colIndex) {
                        grid.getSelectionModel().select(rowIndex);
                        var vdt = grid.getSelectionModel().getSelection()[0].data;
                        if (vdt.KODE_JENIS_DOKUMEN !== "380") {
                          grid.getStore().removeAt(rowIndex);
                        }
                      },
                    },
                  ],
                },
              ],
              listeners: {
                beforeedit: function (grid, e) {
                  if (e.record.data.KODE_JENIS_DOKUMEN === "380") {
                    e.cancel = true;
                  }
                },
              },
              tbar: [
                "-",
                //
                { xtype: "button", pid: "btsearch_invoice", text: "Pilih Invoice", icon: vconfig.getstyle + "icon/search.ico", tooltip: "Pilih Invoice", handler: "btsearch_invoice_click" },
              ],
            },
          ],
        },  
      ],
    },
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      height: 30,
      dock: "top",
      items: ["-", { xtype: "button", pid: "btsavedokumendraft", text: "Simpan Dokumen Draft", icon: vconfig.getstyle + "icon/save.ico", tooltip: "Simpan Dokumen Draft" }],
      // other options....
    },
  ],
});
