Ext.define("TDK.SYNCHRONIZE.sync_doc_coo.sync_doc_coo", {
  extend: "Ext.form.Panel",
  alias: "widget.sync_doc_coo",
  reference: "sync_doc_coo",
  config: {},
  requires: [
    //
    "TDK.SYNCHRONIZE.sync_doc_coo.GRIDsync_doc_coo",
    "TDK.SYNCHRONIZE.sync_doc_coo.Csync_doc_coo",
  ],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Csync_doc_coo",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panelsync_doc_coo",
      layout: "card",
      frame: false,
      border: false,
      items: [{ xtype: "GRIDsync_doc_coo" }],
      dockedItems: [
        {
          xtype: "toolbar",
          dock: "top",
          items: [
            "-",
            {
              xtype: "combobox",
              name: "CBO_FILTERKEY",
              fieldLabel: "Filter Data Key",
              labelWidth: 80,
              width: 350,
              displayField: "DEFNAME",
              valueField: "DEFCODE",
              fieldCls: "fieldinput",
              allowBlank: false,
              queryMode: "local",
              forceSelection: true,
              typeAhead: true,
              minChars: 0,
              anyMatch: true,
              value: "0",
              store: new Ext.data.Store({
                data: [
                  { DEFCODE: "0", DEFNAME: "All Data" },
                  { DEFCODE: "1", DEFNAME: "Belum Mapping Supplier" },
                  { DEFCODE: "2", DEFNAME: "Belum Mapping Item/Part" },
                  { DEFCODE: "3", DEFNAME: "Belum Ada Dokumen BC" },
                  { DEFCODE: "4", DEFNAME: "Belum Proses Receiving Dokumen" },
                  { DEFCODE: "5", DEFNAME: "Dokumen BC 23" },
                  { DEFCODE: "6", DEFNAME: "Dokumen BC 23 Kurir" },
                  { DEFCODE: "7", DEFNAME: "Dokumen BC 20 Kurir" },
                  { DEFCODE: "8", DEFNAME: "Dokumen BC 40" },
                  { DEFCODE: "9", DEFNAME: "Dokumen BC 27" },
                  { DEFCODE: "10", DEFNAME: "Dokumen BC dalam proses Draft" },
                ],
                fields: ["DEFCODE", "DEFNAME"],
              }),
              listeners: {
                select: function () {
                  var GRID = Ext.ComponentQuery.query("GRIDsync_doc_coo grid[pid=GRIDsync_doc_coo]")[0];
                  GRID.getStore().load();
                },
              },
            },
            "-",
            { xtype: "button", pid: "btrefresh", text: "Refresh", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data", cls: "fontblack-button", handler: "btrefresh_click" },
            "-",
            { xtype: "button", pid: "btdokumen_draft", text: "Pembuatan Draft", icon: vconfig.getstyle + "icon/add.png", tooltip: "Pembuatan Dokumen Draft", handler: "btdokumen_draft_click", cls: "fontblack-button" },
            "-",
            { xtype: "button", pid: "btmapping_dokumen", text: "Proses Mapping Dokumen", icon: vconfig.getstyle + "icon/show_all.png", tooltip: "Mapping Dokumen", handler: "btmapping_dokumen_click", cls: "fontblack-button" },
            "->",
            { xtype: "button", pid: "btmapping_dokumen", text: "Sumber Dokumen", icon: vconfig.getstyle + "icon/paperclip.ico", tooltip: "Mapping Dokumen", handler: "btsumberdokumen_click", cls: "fontblack-button" },
          ],
          // other options....
        },
      ],
    });

    this.callParent(arguments);
  },
});
