Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDjaminan", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDjaminan",
  pid: "GRIDjaminan",
  emptyText: "No Matching Records",
  autoScroll: true,
  viewConfig: {
    enableTextSelection: true,
  },
  flex: 1,
  store: {
    autoLoad: true,
    remoteSort: false,
    remoteFilter: false,
    pageSize: 0,
    fields: [
      { name: "ID", type: "int" },
      { name: "KODE_JENIS_JAMINAN", type: "string" },
      { name: "NILAI_JAMINAN", type: "float" },
      { name: "NOMOR_BPJ", type: "string" },
      { name: "NOMOR_JAMINAN", type: "string" },
      { name: "PENJAMIN", type: "string" },
      { name: "TANGGAL_BPJ", type: "date" },
      { name: "TANGGAL_JAMINAN", type: "date" },
      { name: "TANGGAL_JATUH_TEMPO", type: "date" },
      { name: "EDS_NOMOR_AJU", type: "string" },
    ],
    proxy: {
      type: "ajax",
      disableCaching: false,
      noCache: false,
      headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
      actionMethods: { read: "POST" },
      url: vconfig.service_api + "atemp_dokumen/atemp_dokumens",
      reader: {
        type: "json",
        rootProperty: "Rows",
        totalProperty: "TotalRows",
        successProperty: "success",
      },
    },
    listeners: {
      beforeload: function (store, operation, eOpts) {
        var FRMmain = store.grid.up("window");
        operation.setParams({
          method: "read_jaminan",
          vdata: Ext.encode(FRMmain.nvdata),
        });
      },
    },
  },
  columns: {
    default: {
      sortable: true,
    },
    items: [
      {
        xtype: "actioncolumn",
        itemId: "actioncolumn",
        width: 25,
        hidden: true,
        items: [
          {
            icon: vconfig.getstyle + "icon/delete.ico",
            handler: function (grid, rowIndex, colIndex) {
              grid.getStore().removeAt(rowIndex);
            },
          },
        ],
      },
      { hidden: true, dataIndex: "ID" },
      {
        header: "JENIS",
        dataIndex: "KODE_JENIS_JAMINAN",
        width: 100,
        editor:
        {
          xtype: "combo_jenis_jaminan",
          name: "CBO_JENIS_JAMINAN",
          displayField: "CGROUP",
          valueField: "KODE_JENIS_JAMINAN",
          fieldCls: "fieldinput",
          allowBlank: false,
          queryMode: "local",
          forceSelection: true,
          typeAhead: true,
          triggerAction: "all",
          minChars: 0,
          anyMatch: true,
          matchFieldWidth: false,
        }
      },
      { header: "NOMOR BPJ", dataIndex: "NOMOR_BPJ", width: 100, editor: { xtype: "textfield" } },
      { header: "NOMOR JAMINAN", dataIndex: "NOMOR_JAMINAN", width: 100, editor: { xtype: "textfield" } },
      { header: "PENJAMIN", dataIndex: "PENJAMIN", width: 100, editor: { xtype: "textfield" } },
      {
        header: "TANGGAL BPJ",
        dataIndex: "TANGGAL_BPJ",
        width: 110,
        editor: {
          xtype: "datefield",
          format: "Y-m-d",
          allowBlank: false
        },
        renderer: function (value) {
          var text = value === null ? null : moment(value).format("YYYY-MM-DD");
          return text;
        },
      },
      {
        header: "TANGGAL JAMINAN",
        dataIndex: "TANGGAL_JAMINAN",
        width: 110,
        editor: {
          xtype: "datefield",
          format: "Y-m-d",
          allowBlank: false
        },
        renderer: function (value) {
          var text = value === null ? null : moment(value).format("YYYY-MM-DD");
          return text;
        },
      },
      {
        header: "TANGGAL TEMPO",
        dataIndex: "TANGGAL_JATUH_TEMPO",
        width: 110,
        editor: {
          xtype: "datefield",
          format: "Y-m-d",
          allowBlank: false
        },
        renderer: function (value) {
          var text = value === null ? null : moment(value).format("YYYY-MM-DD");
          return text;
        },
      },
      {
        header: "NILAI",
        dataIndex: "NILAI_JAMINAN",
        width: 100,
        align: "right",
        editor: { xtype: "currencyfield", hideTrigger: true },
        renderer: function (value) {
          var text = Ext.util.Format.number(value, "0,000.00/i");
          return text;
        }
      },
    ],
  },
  listeners: {
    afterrender: function (grid) {
      grid.getStore().grid = grid;
    },
  },
});
