var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_selling.FRMsync_doc_selling_draft", {
  extend: "Ext.window.Window",
  alias: "widget.FRMsync_doc_selling_draft",
  reference: "FRMsync_doc_selling_draft",
  modal: true,
  title: "Create Document Draft (Selling)",
  closeAction: "hide",
  centered: true,
  autoScroll: true,
  controller: "Csync_doc_selling",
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
        labelWidth: 85,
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
                      name: "CBO_BC",
                      fieldLabel: "Dokumen BC",
                      labelWidth: 90,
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
                          url: vconfig.service_api + "sync_doc_molts/sync_doc_moltss",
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
                    { xtype: "textfield", labelWidth: 90, width: 160, fieldLabel: "Customer", name: "KODE_INTERNAL", fieldCls: "fieldinput", readOnly: true },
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
              handler: "popup_dokumen_selling_click",
            },
          ],
        },
        { header: "PART NO", dataIndex: "PART_NO", sortable: true, width: 90, filter: { xtype: "textfield" } },
        { header: "PART NAME", dataIndex: "PART_NAME", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "HS CODE", dataIndex: "NOMOR_HS", sortable: true, width: 200, filter: { xtype: "textfield" } },
        { header: "QTY (KG)", dataIndex: "QTY_KG", sortable: true, width: 200, filter: { xtype: "textfield" } },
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
        { xtype: "button", pid: "btsearch_selectpartselling", text: "Pilih Item/Part Selling", icon: vconfig.getstyle + "icon/search.ico", tooltip: "Pilih Invoice" },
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
