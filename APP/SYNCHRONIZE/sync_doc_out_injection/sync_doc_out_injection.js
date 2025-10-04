Ext.define("TDK.SYNCHRONIZE.sync_doc_out_injection.sync_doc_out_injection", {
  extend: "Ext.form.Panel",
  alias: "widget.sync_doc_out_injection",
  reference: "sync_doc_out_injection",
  config: {},
  requires: ["TDK.SYNCHRONIZE.sync_doc_out_injection.GRIDsync_doc_out_injection", "TDK.SYNCHRONIZE.sync_doc_out_injection.Csync_doc_out_injection"],
  constructor: function (config) {
    return this.callParent(arguments);
  },
  //untuk include controller
  controller: "Csync_doc_out_injection",
  initComponent: function () {
    Ext.apply(this, {
      xtype: "panel",
      pid: "panelsync_doc_out_injection",
      layout: "card",
      frame: false,
      border: false,
      items: [{ xtype: "GRIDsync_doc_out_injection" }],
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
                  { DEFCODE: "1", DEFNAME: "Belum Mapping Customer" },
                  { DEFCODE: "2", DEFNAME: "Belum Mapping FinishGood/Part" },
                  { DEFCODE: "3", DEFNAME: "Belum Ada Dokumen BC" },
                ],
                fields: ["DEFCODE", "DEFNAME"],
              }),
            },
            "-",
            { xtype: "button", pid: "btrefresh", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data" },
            "-",
            { xtype: "component", html: "Sync WMS" },
            { xtype: "button", pid: "btprocess_sync", icon: vconfig.getstyle + "icon/table_refresh.png", tooltip: "Sinkronisasi Data Invoice" },
            { xtype: "button", pid: "btpick_invoice", icon: vconfig.getstyle + "icon/search.png", tooltip: "Sinkronisasi Data Invoice" }, "-",
            { xtype: "component", html: "Sync AJU" },
            { xtype: "button", pid: "btprocess_syncaju", icon: vconfig.getstyle + "icon/replace.ico", tooltip: "Sinkronisasi dengan AJU" },
            "-",
            { xtype: "component", html: "Mapping" },
            { xtype: "button", pid: "btmapping_supplier", icon: vconfig.getstyle + "icon/show_complete.png", tooltip: "Mapping Customer" },
            { xtype: "button", pid: "btmapping_itempart", icon: vconfig.getstyle + "icon/show_all.png", tooltip: "Mapping FinishGood" },
            "-",
            { xtype: "component", html: "Draft" },
            { xtype: "button", pid: "btdokumen_draft", icon: vconfig.getstyle + "icon/paperclip.ico", tooltip: "Pembuatan Draft Dokumen Pengeluaran" },
            "-",
            "->",
            { xtype: "button", text: "Log", pid: "btlog_aw", icon: vconfig.getstyle + "icon/Book%201.ico", tooltip: "Log Dokumen AW" },
            { xtype: "button", text: "VIEW INVOICE WMS", pid: "btViewInvoiceWMS", icon: vconfig.getstyle + "icon/Book%201.ico", tooltip: "VIEW INVOICE WMS" },
          ],
          // other options....
        },
      ],
    });

    this.callParent(arguments);
  },
});
