var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_scrap.FRMsync_doc_scrap_draft", {
  extend: "Ext.window.Window",
  alias: "widget.FRMsync_doc_scrap_draft",
  reference: "FRMsync_doc_scrap_draft",
  modal: true,
  title: "Create Document Draft (Scrap)",
  closeAction: "hide",
  centered: true,
  autoScroll: true,
  controller: "Csync_doc_scrap",
  //y: -110,
  width: mainpanel.getWidth() * 0.9,
  height: mainpanel.getHeight() * 0.8,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  bodyPadding: "5 5 5 5",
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
              xtype: "fieldset",
              title: "Dokumen Info",
              items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    {
                      xtype: "combobox",
                      name: "BC_TYPE",
                      fieldLabel: "Dokumen BC",
                      width: 200,
                      displayField: "MODE_NAME",
                      valueField: "MODE_CODE",
                      fieldCls: "fieldinput",
                      allowBlank: false,
                      queryMode: "local",
                      forceSelection: true,
                      typeAhead: true,
                      minChars: 0,
                      anyMatch: true,
                      store: {
                        autoLoad: true,
                        remoteSort: true,
                        remoteFilter: true,
                        pageSize: 17,
                        fields: ["MODE_CODE", "MODE_NAME"],
                        proxy: {
                          type: "ajax",
                          disableCaching: false,
                          noCache: false,
                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                          actionMethods: { read: "POST" },
                          url: vconfig.service_api + "sync_doc_scrap/sync_doc_scraps",
                          extraParams: {
                            method: "read_draft_bc",
                          },
                          reader: {
                            type: "json",
                            rootProperty: "Rows",
                            totalProperty: "TotalRows",
                            successProperty: "success",
                          },
                        },
                      },
                    },
                  ],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [
                    { xtype: "textfield", width: 160, fieldLabel: "Customer", name: "KODE_INTERNAL", fieldCls: "fieldinput", readOnly: true },
                    { xtype: "textfield", width: 350, name: "NAMA", fieldCls: "fieldinput", readOnly: true },
                    {
                      xtype: "button",
                      pid: "btsearch",
                      margin: "5 0 0 0",
                      icon: vconfig.getstyle + "icon/search.ico",
                      tooltip: "search",
                    },
                  ],
                },
                { xtype: "tbspacer", height: 5 },
              ],
            },
          ],
        },
      ],
    },
    {
      xtype: "grid",
      pid: "GRIDdocument_draft",
      emptyText: "No Matching Records",
      autoScroll: true,
      flex: 1,
      plugins: ["filterfield", { ptype: "cellediting", clicksToEdit: 1 }],
      viewConfig: {
        enableTextSelection: true,
      },
      store: {},
      columns: [
        { xtype: "rownumberer", width: 40 },
        {
          xtype: "actioncolumn",
          width: 25,
          menuDisabled: true,
          sortable: false,
          items: [
            {
              icon: vconfig.getstyle + "icon/grid.png",
              handler: "popup_dokumen_scrap_click",
            },
          ],
        },
        { header: "PART NO", dataIndex: "PART_NO", sortable: true, width: 90, filter: { xtype: "textfield" } },
        { header: "PART NAME", dataIndex: "PART_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "HS CODE", dataIndex: "NOMOR_HS", sortable: true, width: 65, filter: { xtype: "textfield" } },
        { header: "QTY (KG)", dataIndex: "QTY_KG", sortable: true, width: 60, filter: { xtype: "textfield" } },
      ],
      listeners: {
        beforeedit: function (grid, e) {
          if (e.record.data.KODE_JENIS_DOKUMEN === "380") {
            e.cancel = true;
          }
        },
      },
      tbar: [
        "-",
        //
        { xtype: "button", pid: "btsearch_selectpartscrap", text: "Pilih Item/Part Scrap", icon: vconfig.getstyle + "icon/search.ico", tooltip: "Pilih Invoice" },
      ],
    },
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      height: 30,
      dock: "top",
      items: [
        //
        { xtype: "tbspacer", width: 10 },
        "-",
        { xtype: "button", pid: "btnew_input", text: "New Input", icon: vconfig.getstyle + "icon/add.png", tooltip: "Input Baru" },
        "-",
        { xtype: "button", pid: "btsave", text: "Save", icon: vconfig.getstyle + "icon/save.ico", tooltip: "Save Data" },
        "-",
        { xtype: "button", pid: "btdelete", text: "Delete", icon: vconfig.getstyle + "icon/delete.ico", tooltip: "Delete Data" },
      ],
      // other options....
    },
  ],
  listeners: {
    afterlayout: function (cmp) {
      try {
        var FRM = cmp.query("form")[0];
        FRM.getForm().reset();
      } catch (ex) {
        COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      }
    },
  },
});
