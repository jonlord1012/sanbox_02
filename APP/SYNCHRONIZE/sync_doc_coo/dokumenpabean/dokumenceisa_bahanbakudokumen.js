Ext.define("TDK.SYNCHRONIZE.sync_doc_coo.dokumenpabean.dokumenceisa_bahanbakudokumen", {
    extend: "Ext.form.Panel",
    alias: "widget.dokumenceisa_bahanbakudokumen",
    reference: "dokumenceisa_bahanbakudokumen",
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
        pid: "GRIDdokumenceisa_bahanbakudokumen",
        emptyText: "No Matching Records",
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
            url: vconfig.service_api + "sync_doc/sync_docs",
            extraParams: {
              method: "read_dokumenpabean_header",
              module: "coo",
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
                var GRID = Ext.ComponentQuery.query("sync_doc_coo GRIDsync_doc_coo grid[pid=GRIDsync_doc_coo]")[0];
                var vdt = GRID.getSelectionModel().getSelection()[0].data;
                operation.setParams({
                  INVOICE_NO: vdt.INVOICE_NO,
                });
              } catch (ex) {
                COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
              }
            },
          },
        },
  
        plugins: ["filterfield"],
        viewConfig: {
          enableTextSelection: true,
        },
        columns: [
          { xtype: "rownumberer", width: 50 },
          { header: "SERIBARANG", dataIndex: "SERIBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "JUMLAHKEMASAN", dataIndex: "JUMLAHKEMASAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "JUMLAHSATUAN", dataIndex: "JUMLAHSATUAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEASALBAHANBAKU", dataIndex: "KODEASALBAHANBAKU", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEFASILITASTARIF", dataIndex: "KODEFASILITASTARIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEJENISPUNGUTAN", dataIndex: "KODEJENISPUNGUTAN", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODEJENISTARIF", dataIndex: "KODEJENISTARIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "KODESATUANBARANG", dataIndex: "KODESATUANBARANG", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAIBAYAR", dataIndex: "NILAIBAYAR", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAIFASILITAS", dataIndex: "NILAIFASILITAS", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "NILAISUDAHDILUNASI", dataIndex: "NILAISUDAHDILUNASI", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "SERIBAHANBAKU", dataIndex: "SERIBAHANBAKU", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "TARIF", dataIndex: "TARIF", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "TARIFFASILITAS", dataIndex: "TARIFFASILITAS", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "BARANGTRANSID", dataIndex: "BARANGTRANSID", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "EDS_NOMOR_AJU", dataIndex: "EDS_NOMOR_AJU", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "EDS_SA_NO", dataIndex: "EDS_SA_NO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "EDS_ID_HEADER", dataIndex: "EDS_ID_HEADER", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "ID_COMPANY", dataIndex: "ID_COMPANY", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
          { header: "INVOICE_NO", dataIndex: "INVOICE_NO", sortable: true, width: 100, hidden: false, filter: { xtype: "textfield" } },
        ],
        bbar: ["-"],
      },
    ],
    dockedItems: [
      {
        xtype: "toolbar",
        height: 30,
        dock: "top",
        items: [
          "-",
          {
            xtype: "button",
            pid: "btrefresh",
            icon: vconfig.getstyle + "icon/update.ico",
            tooltip: "Refresh Data",
            handler: function () {
              var me = this;
              console.log(me);
              var GRID = Ext.ComponentQuery.query("dokumenpabean dokumenceisa_bahanbakudokumen grid[pid=GRIDdokumenceisa_bahanbakudokumen]")[0];
              GRID.getStore().load();
            },
          },
        ],
        // other options....
      },
    ],
  });
  