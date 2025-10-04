Ext.define("TDK.EXIM_AW.bcout_27.GRIDbcout_27", {
  extend: "Ext.form.Panel",
  alias: "widget.GRIDbcout_27",
  reference: "GRIDbcout_27",
  frame: false,
  border: false,
  autoScroll: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  items: [
    {
      xtype: "grid",
      pid: "GRIDbcout_27",
      emptyText: "No Matching Records",
      autoScroll: true,
      flex: 1,
      plugins: ["filterfield"],
      viewConfig: {
        enableTextSelection: true,
        columnLines: true,
      },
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
          url: vconfig.service_api + "bcout_27/bcout_27s",
          extraParams: {
            method: "read_data",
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
              var CBO_FILTERKEY = Ext.ComponentQuery.query("bcout_27 combobox[name=CBO_FILTERKEY]")[0];
              operation.setParams({
                cbo_filterkey: CBO_FILTERKEY.getValue(),
              });
            } catch (ex) {
              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
            }
          },
        },
      },
      columns: [
        { xtype: "rownumberer", width: 50 },
        {
          xtype: "actioncolumn",
          width: 35,
          align: "center",
          menuDisabled: true,
          sortable: false,
          items: [
            {
              icon: vconfig.getstyle + "icon/grid.png",
              handler: "btdetail_rows_click",
              tooltip: "Detail Dokumen",
            },
          ],
        },
        { header: "STATUS", dataIndex: "POSTINGSTATUS", sortable: false, width: 80, filter: { xtype: "textfield" } },
        { header: "EDS_ID_HEADER", dataIndex: "EDS_ID_HEADER", sortable: false, width: 80, filter: { xtype: "textfield" }, hidden: true },
        { header: "COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "SOURCE", dataIndex: "MODE_SOURCE", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "TYPE", dataIndex: "TYPE_SOURCE", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "BC TYPE", dataIndex: "KODE_DOKUMEN", sortable: true, width: 75, filter: { xtype: "textfield" } },
        { header: "INVOICE", dataIndex: "NOMOR_DOKUMEN", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "INVOICE DATE", dataIndex: "TANGGAL_DOKUMEN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "VALUTA", dataIndex: "KODE_VALUTA", sortable: true, width: 80, filter: { xtype: "textfield" } },
        {
          header: "NDBPM",
          dataIndex: "NDPBM",
          sortable: true,
          width: 90,
          align: "right",
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? 0 : Ext.util.Format.number(value, "0,000.00/i");
            return text;
          },
        },
        {
          header: "CIF",
          dataIndex: "CIF",
          align: "right",
          sortable: true,
          width: 120,
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? 0 : Ext.util.Format.number(value, "0,000.00/i");
            return text;
          },
        },
        {
          header: "CIF RP",
          dataIndex: "CIF_RUPIAH",
          align: "right",
          sortable: true,
          width: 120,
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? 0 : Ext.util.Format.number(value, "0,000.00/i");
            return text;
          },
        },
        {
          header: "FOB",
          dataIndex: "FOB",
          align: "right",
          sortable: true,
          width: 120,
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? 0 : Ext.util.Format.number(value, "0,000.00/i");
            return text;
          },
        },
        {
          header: "H PENYERAHAN",
          dataIndex: "HARGA_PENYERAHAN",
          align: "right",
          sortable: true,
          width: 120,
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? 0 : Ext.util.Format.number(value, "0,000.00/i");
            return text;
          },
        },
        {
          header: "NILAI BARANG",
          dataIndex: "NILAI_BARANG",
          align: "right",
          sortable: true,
          width: 120,
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? 0 : Ext.util.Format.number(value, "0,000.00/i");
            return text;
          },
        },
        { header: "CAR (NO AJU)", dataIndex: "NOMOR_AJU", sortable: true, width: 180, filter: { xtype: "textfield" } },
        {
          header: "TGL AJU",
          dataIndex: "TANGGAL_AJU",
          sortable: true,
          width: 80,
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? null : moment(value).format("YYYY-MM-DD");
            return text;
          },
        },
        { header: "NO DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 180, filter: { xtype: "textfield" } },
        {
          header: "TGL DAFTAR",
          dataIndex: "TANGGAL_DAFTAR",
          sortable: true,
          width: 80,
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? null : moment(value).format("YYYY-MM-DD");
            return text;
          },
        },
        { header: "VENDOR", dataIndex: "NAMA_SUPPLIER", sortable: true, width: 300, filter: { xtype: "textfield" } },
        { header: "CREATED BY", dataIndex: "CREATE_USER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        {
          header: "DATE",
          dataIndex: "CREATE_DATE",
          sortable: true,
          width: 140,
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? null : moment(value).format("YYYY-MM-DD HH:mm:ss");
            return text;
          },
        },
        { header: "UPDATED BY", dataIndex: "UPDATE_USER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        {
          header: "DATE",
          dataIndex: "UPDATE_DATE",
          sortable: true,
          width: 140,
          filter: { xtype: "textfield" },
          renderer: function (value) {
            var text = value === null ? null : moment(value).format("YYYY-MM-DD HH:mm:ss");
            return text;
          },
        },
        { header: "CARA INPUT", dataIndex: "CARA_INPUT", sortable: true, width: 140, filter: { xtype: "textfield" } },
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
