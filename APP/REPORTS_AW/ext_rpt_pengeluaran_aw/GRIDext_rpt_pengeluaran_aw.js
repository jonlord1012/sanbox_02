Ext.define("TDK.REPORTS_AW.ext_rpt_pengeluaran_aw.GRIDext_rpt_pengeluaran_aw", {
  extend: "Ext.form.Panel",
  alias: "widget.GRIDext_rpt_pengeluaran_aw",
  reference: "GRIDext_rpt_pengeluaran_aw",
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
      xtype: "grid",
      pid: "GRIDext_rpt_pengeluaran_aw",
      emptyText: "No Matching Records",
      plugins: ["filterfield", "gridexporter"],
      autoScroll: true,
      flex: 1,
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
          url: vconfig.service_api + "ext_rpt_pengeluaran_aw/ext_rpt_pengeluaran_aws",
          extraParams: {
            method: "read_to_grid",
          },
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
              var VIDCOMPANY = Ext.ComponentQuery.query("ext_rpt_pengeluaran_aw combobox[name=CBO_SOURCE]")[0];
              var VBCTYPE = Ext.ComponentQuery.query("ext_rpt_pengeluaran_aw combobox[name=CBO_BCTYPE]")[0];
              var VFROMDATE = Ext.ComponentQuery.query("ext_rpt_pengeluaran_aw datefield[name=tfromdate]")[0];
              var VTODATE = Ext.ComponentQuery.query("ext_rpt_pengeluaran_aw datefield[name=ttodate]")[0];

              operation.setParams({
                VIDCOMPANY: VIDCOMPANY.getValue(),
                VBCTYPE: VBCTYPE.getValue(),
                VFROMDATE: moment(VFROMDATE.getValue()).format("YYYY-MM-DD"),
                VTODATE: moment(VTODATE.getValue()).format("YYYY-MM-DD"),
              });
            } catch (ex) {
              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
            }
          },
        },
      },
      viewConfig: {
        enableTextSelection: true,
      },
      columns: [
        { xtype: "rownumberer", width: 40 },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "TIPE BC", dataIndex: "JENIS_DOKUMEN_PABEAN" },
        { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "NOMOR DOKUMEN", dataIndex: "NOMOR_DOKUMEN_PABEAN" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "TANGGAL DOKUMEN", dataIndex: "TANGGAL_DOKUMEN_PABEAN" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "NOMOR AJU", dataIndex: "NOMOR_AJU" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "TANGGAL AJU", dataIndex: "TANGGAL_AJU" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "NOMOR SURAT JALAN", dataIndex: "NOMOR_BUKTI_PENGELUARAN_BARANG" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "TANGGAL SURAT JALAN", dataIndex: "TANGGAL_BUKTI_PENGELUARAN_BARANG" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "BUYER", dataIndex: "NAMA_ENTITAS" },
        { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "KODE BARANG ", dataIndex: "KODE_BARANG" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "NAMA BARANG ", dataIndex: "URAIAN_BARANG" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "TIPE BARANG ", dataIndex: "TIPE" },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "SAT ", dataIndex: "SAT" },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "JML", dataIndex: "JML" },
        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "VALAS ", dataIndex: "VALAS" },
        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "TOTAL HARGA ", dataIndex: "NILAI_BARANG" },

      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        displayMsg: "Displaying topics {0} - {1} of {2}",
        emptyMsg: "No topics to display",
      },
    },
  ],
});
