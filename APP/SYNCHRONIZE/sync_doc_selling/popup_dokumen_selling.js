var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_selling.popup_dokumen_selling", {
  extend: "Ext.window.Window",
  alias: "widget.popup_dokumen_selling",
  reference: "popup_dokumen_selling",
  modal: true,
  title: "Item Part Selling",
  closeAction: "hide",
  centered: true,
  autoScroll: true,
  controller: "Csync_doc_selling",
  //y: -110,
  width: mainpanel.getWidth() * 0.8,
  height: mainpanel.getHeight() * 0.7,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  items: [
    {
      xtype: "form",
      border: false,
      frame: false,
      fieldDefaults: {
        labelAlign: "right",
        labelWidth: 65,
        margin: "5 10 0 0",
      },
      items: [
        {
          xtype: "container",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          flex: 1,
          items: [
            {
              xtype: "container",
              layout: "hbox",
              items: [
                { xtype: "textfield", width: 160, fieldLabel: "Customer", name: "KODE_INTERNAL", fieldCls: "fieldinput", readOnly: true },
                { xtype: "textfield", width: 350, name: "NAMA", fieldCls: "fieldinput", readOnly: true },
                {
                  xtype: "button",
                  pid: "btsearch",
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
            { xtype: "tbspacer", height: 5 },
          ],
        },
      ],
    },
    {
      xtype: "grid",
      pid: "GRIDpopup_dokumen_selling",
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
