var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_selling.popup_item_selling", {
  extend: "Ext.window.Window",
  alias: "widget.popup_item_selling",
  reference: "popup_item_selling",
  modal: true,
  title: "Item Part Selling",
  closeAction: "hide",
  centered: true,
  autoScroll: true,
  controller: "Csync_doc_selling",
  //y: -110,
  width: mainpanel.getWidth() * 0.5,
  height: mainpanel.getHeight() * 0.6,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  items: [
    {
      xtype: "grid",
      pid: "GRIDpopup_item_selling",
      emptyText: "No Matching Records",
      autoScroll: true,
      flex: 1,
      store: {
        autoLoad: true,
        remoteSort: true,
        remoteFilter: true,
        pageSize: 10,
        proxy: {
          type: "ajax",
          disableCaching: false,
          noCache: false,
          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
          actionMethods: { read: "POST" },
          url: vconfig.service_api + "mst_item/mst_items",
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
              var keyaddon = Ext.encode([{ property: "A.PART_GROUP", value: "PART Selling" }]);
              operation.setParams({
                method: "read_in",
                filter: keyaddon,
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
        getRowClass: function (record) {
          return record.get("NOMOR_AJU") === null || record.get("NOMOR_DAFTAR") === null ? "gridrow-red" : "";
        },
      },
      columns: [
        { xtype: "rownumberer", width: 40 },
        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "PART NO", dataIndex: "PART_NO" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "PART_NAME", dataIndex: "PART_NAME" },
        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "PART_DESCRIPTION", dataIndex: "PART_DESCRIPTION" },
      ],
      bbar: {
        xtype: "pagingtoolbar",
        displayInfo: true,
        displayMsg: "Displaying topics {0} - {1} of {2}",
        emptyMsg: "No topics to display",
      },
    },
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      height: 30,
      dock: "top",
      items: [
        //
      ],
      // other options....
    },
  ],
  listeners: {
    afterlayout: function (cmp) {
      try {
      } catch (ex) {
        COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      }
    },
  },
});
