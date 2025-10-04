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
          reader: {
            type: "json",
            rootProperty: "Rows",
            totalProperty: "TotalRows",
            successProperty: "success",
          },
          extraParams: {
            method: "read_data",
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
        /*{ header: "STATUS", dataIndex: "KODE_STATUS", sortable: true, width: 50, filter: { xtype: "textfield" } },
        { header: "DESC", dataIndex: "URAIAN_STATUS", sortable: true, width: 100, filter: { xtype: "textfield" } },*/
        { header: "STATUS", dataIndex: "POSTINGSTATUS", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "SOURCE", dataIndex: "MODE_SOURCE", sortable: true, width: 65, filter: { xtype: "textfield" } },
        { header: "BC TYPE", dataIndex: "KODE_DOKUMEN_PABEAN", sortable: true, width: 75, filter: { xtype: "textfield" } },
        { header: "INVOICE", dataIndex: "NOMOR_DOKUMEN", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "VALUTA", dataIndex: "KODE_VALUTA", sortable: true, width: 80, filter: { xtype: "textfield" } },

        { header: "CIF", dataIndex: "CIF", renderer: "formatAmount", align: "right", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "CIF RP", dataIndex: "CIF_RUPIAH", renderer: "formatAmount", align: "right", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "CAR (NO AJU)", dataIndex: "NOMOR_AJU", sortable: true, width: 180, filter: { xtype: "textfield" } },
        { header: "TANGGAL AJU", dataIndex: "TANGGAL_AJU", sortable: true, width: 80, renderer: "formatDate", filter: { xtype: "textfield" } },
        { header: "NO DAFTAR", dataIndex: "NOMOR_DAFTAR", sortable: true, width: 180, filter: { xtype: "textfield" } },
        { header: "TANGGAL DAFTAR", dataIndex: "TANGGAL_DAFTAR", sortable: true, width: 80, renderer: "formatDate", filter: { xtype: "textfield" } },

        { header: "ENTITAS", dataIndex: "NAMAENTITAS", sortable: true, width: 300, filter: { xtype: "textfield" } },
        { header: "CREATED DATE", dataIndex: "CREATE_DATE", sortable: true, width: 100, renderer: "formatDate", filter: { xtype: "textfield" } },
        { header: "CREATED BY", dataIndex: "CREATE_USER", sortable: true, width: 100, filter: { xtype: "textfield" } },
        /*
        { header: "CPY", dataIndex: "ID_COMPANY", sortable: true, width: 50, filter: { xtype: "textfield" } },
        { header: "NILAI BARANG", dataIndex: "NILAIBARANG", renderer: "formatAmount", align: "right", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "SOURCE", dataIndex: "MODE_SOURCE", sortable: true, width: 65, filter: { xtype: "textfield" } },
        { header: "INVOICE", dataIndex: "NOMORDOKUMEN", sortable: true, width: 100, filter: { xtype: "textfield" } },
        { header: "INV DATE", dataIndex: "TANGGALDOKUMEN", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "CAR (NO AJU)", dataIndex: "NOMORAJU", sortable: true, width: 180, filter: { xtype: "textfield" } },
        { header: "AJU DATE", dataIndex: "TANGGALAJU", sortable: true, width: 80, filter: { xtype: "textfield" } },
        { header: "CIF", dataIndex: "CIF", renderer: "formatAmount", align: "right", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "HARGA_INVOICE", dataIndex: "HARGAINVOICE", renderer: "formatAmount", align: "right", sortable: true, width: 120, filter: { xtype: "textfield" } },
        { header: "PEMASOK", dataIndex: "NAMAENTITAS", sortable: true, width: 300, filter: { xtype: "textfield" } },
        */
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
