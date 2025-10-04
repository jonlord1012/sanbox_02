Ext.define("TDK.EXIM_AW.atemp_dokumen.GRIDdokumen", {
  extend: "Ext.grid.Panel",
  xtype: "GRIDdokumen",
  pid: "GRIDdokumen",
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
      { name: "KODE_DOKUMEN", type: "string" },
      { name: "NOMOR_DOKUMEN", type: "string" },
      { name: "SERI", type: "string" },
      { name: "TANGGAL_DOKUMEN", type: "date" },
      { name: "NOMOR_DOKUMEN", type: "string" },
      { name: "ID_COMPANY", type: "string" },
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
          method: "read_dokumen",
          vdata: Ext.encode(FRMmain.nvdata),
        });
      },
    },
  },
  plugins: ["filterfield"],
  columns: {
    defaults: {
      sortable: false,
      menuDisabled: true,
      filter: { xtype: "textfield" },
    },
    items: [
      {
        header: "Seri Dokumen",
        dataIndex: "SERI",
        filter: { xtype: "textfield" },
        width: 100,
      },
      {
        header: "Kode Dokumen",
        dataIndex: "KODE_DOKUMEN",
        width: 110,
        editor: {
          xtype: "combo_kode_dokumen",
          name: "CBO_KODE_DOKUMEN",
          displayField: "KODE_DOKUMEN",
          valueField: "KODE_DOKUMEN",
          fieldCls: "fieldinput",
          allowBlank: false,
          queryMode: "local",
          forceSelection: true,
          typeAhead: true,
          triggerAction: "all",
          minChars: 0,
          anyMatch: true,
          matchFieldWidth: false,
        },
      },
      {
        header: "Tgl Dokumen",
        dataIndex: "TANGGAL_DOKUMEN",
        width: 100,
        filter: "false",
        editor: {
          xtype: "datefield",
          allowBlank: false,
          format: "Y-m-d",
        },

        renderer: function (value) {
          var text = value === null ? null : moment(value).format("YYYY-MM-DD");
          return text;
        },
      },
      {
        header: "Nomor",
        dataIndex: "NOMOR_DOKUMEN",
        flex: 1,
        editor: {
          xtype: "textfield",
          allowBlank: false,
        },
      },
      {
        xtype: "actioncolumn",
        itemId: "actioncolumn",
        width: 25,
        filter: false,
        hidden: true,
        items: [
          {
            icon: vconfig.getstyle + "icon/delete.ico",
            handler: function (grid, rowIndex, colIndex, e, a, rec) {
              var vdt = rec.data;
              var ncheck = ["217", "380"];
              if (ncheck.includes(vdt.KODE_JENIS_DOKUMEN)) {
                return false;
              }
              grid.getStore().removeAt(rowIndex);
              var idx = 0;
              grid.getStore().each(function (rec) {
                rec.set("SERI_DOKUMEN", idx + 1);
                idx++;
              });
              grid.getStore().commitChanges();
            },
          },
        ],
      },
    ],
  },
  listeners: {
    afterrender: function (grid) {
      grid.getStore().grid = grid;
    },
  },
});
