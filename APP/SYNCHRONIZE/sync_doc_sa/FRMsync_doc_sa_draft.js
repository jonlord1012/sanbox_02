var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.SYNCHRONIZE.sync_doc_sa.FRMsync_doc_sa_draft", {
  extend: "Ext.window.Window",
  alias: "widget.FRMsync_doc_sa_draft",
  reference: "FRMsync_doc_sa_draft",
  modal: true,
  title: "Create Document Draft (SA FG)",
  closeAction: "hide",
  centered: true,
  autoScroll: true,
  controller: "Csync_doc_sa",
  //y: -110,
  width: mainpanel.getWidth() * 0.97,
  height: mainpanel.getHeight() * 0.97,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  bodyPadding: "5 5 5 5",
  items: [
    {
      xtype: "form",
      layout: { type: "vbox", pack: "start", align: "stretch" },
      border: false,
      frame: false,
      flex: 1,
      fieldDefaults: {
        labelAlign: "right",
        labelWidth: 70,
        margin: "5 10 0 0",
      },
      items: [
        {
          xtype: "container",
          flex: 1,
          layout: { type: "hbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "container",
              layout: { type: "vbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "container",
                  layout: "box",
                  items: [
                    //
                    { xtype: "textfield", fieldLabel: "SA No", name: "SANO", width: 300, fieldCls: "fieldlock", readOnly: true, value: "" },
                    {
                      xtype: "button",
                      pid: "btsearch_sa_list",
                      margin: "5 0 0 0",
                      icon: vconfig.getstyle + "icon/search.ico",
                      handler: "btsearch_sa_list_click",
                      tooltip: "search",
                    },
                  ],
                },
                {
                  xtype: "container",
                  layout: "box",
                  items: [
                    //
                    { xtype: "textfield", fieldLabel: "SA Date", name: "SADATE", width: 200, fieldCls: "fieldlock", readOnly: true, value: "" },
                  ],
                },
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
                          url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
              ],
            },
            {
              xtype: "tbspacer",
              width: 50,
            },
          ],
        },
        {
          xtype: "container",
          height: 450,
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "tabpanel",
              flex: 1,
              plain: true,
              items: [
                {
                  title: "SA HEADER",
                  layout: { type: "vbox", pack: "start", align: "stretch" },
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDsync_doc_sa_draft_header",
                      emptyText: "No Matching Records",
                      autoScroll: true,
                      flex: 1,
                      store: {
                        autoLoad: false,
                        remoteSort: false,
                        remoteFilter: false,
                        pageSize: 0,
                        proxy: {
                          type: "ajax",
                          disableCaching: false,
                          noCache: false,
                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                          actionMethods: { read: "POST" },
                          url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
                              var FRMsync_doc_sa_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_draft form")[0];
                              var dtform = FRMsync_doc_sa_draft.getValues(false, false, false, true);
                              operation.setParams({
                                method: "process_data",
                                vmodule: "DATA_HEADER",
                                vheader: Ext.encode(dtform),
                                vdetail: "",
                              });
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      },
                      plugins: ["filterfield", "gridexporter"],
                      viewConfig: {
                        enableTextSelection: true,
                      },
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "SANO", dataIndex: "SANO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "DATE", dataIndex: "SADATE" },
                      ],
                      bbar: {
                        xtype: "pagingtoolbar",
                        displayInfo: true,
                        displayMsg: "Displaying topics {0} - {1} of {2}",
                        emptyMsg: "No topics to display",
                      },
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          items: [
                            "-",
                            {
                              xtype: "button",
                              text: "Download",
                              handler: "exportTo_sa_draft_header",
                              icon: vconfig.getstyle + "icon/exceldownload.png",
                              cfg: {
                                type: "excel07",
                                ext: "xlsx",
                              },
                            },
                          ],
                          // other options....
                        },
                      ],
                    },
                  ],
                },
                {
                  title: "INVOICE",
                  layout: { type: "vbox", pack: "start", align: "stretch" },
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDsync_doc_sa_draft_invoice",
                      emptyText: "No Matching Records",
                      autoScroll: true,
                      flex: 1,
                      store: {
                        autoLoad: false,
                        remoteSort: false,
                        remoteFilter: false,
                        pageSize: 0,
                        proxy: {
                          type: "ajax",
                          disableCaching: false,
                          noCache: false,
                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                          actionMethods: { read: "POST" },
                          url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
                              var FRMsync_doc_sa_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_draft form")[0];
                              var dtform = FRMsync_doc_sa_draft.getValues(false, false, false, true);
                              operation.setParams({
                                method: "process_data",
                                vmodule: "DATA_INVOICE",
                                vheader: Ext.encode(dtform),
                                vdetail: "",
                              });
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      },
                      plugins: ["filterfield", "gridexporter"],
                      viewConfig: {
                        enableTextSelection: true,
                      },
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "SANO", dataIndex: "SANO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE_NO", dataIndex: "INVOICE_NO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE_DATE", dataIndex: "INVOICE_DATE" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "DRNO", dataIndex: "DRNO" },
                      ],
                      bbar: {
                        xtype: "pagingtoolbar",
                        displayInfo: true,
                        displayMsg: "Displaying topics {0} - {1} of {2}",
                        emptyMsg: "No topics to display",
                      },
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          items: [
                            "-",
                            {
                              xtype: "button",
                              text: "Download",
                              handler: "exportTo_sa_draft_invoice",
                              icon: vconfig.getstyle + "icon/exceldownload.png",
                              cfg: {
                                type: "excel07",
                                ext: "xlsx",
                              },
                            },
                          ],
                          // other options....
                        },
                      ],
                    },
                  ],
                },
                {
                  title: "FINISH GOOD",
                  layout: { type: "vbox", pack: "start", align: "stretch" },
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDsync_doc_sa_draft_finishgood",
                      emptyText: "No Matching Records",
                      autoScroll: true,
                      flex: 1,
                      store: {
                        autoLoad: false,
                        remoteSort: false,
                        remoteFilter: false,
                        pageSize: 0,
                        proxy: {
                          type: "ajax",
                          disableCaching: false,
                          noCache: false,
                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                          actionMethods: { read: "POST" },
                          url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
                              var FRMsync_doc_sa_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_draft form")[0];
                              var dtform = FRMsync_doc_sa_draft.getValues(false, false, false, true);
                              operation.setParams({
                                method: "process_data",
                                vmodule: "DATA_FINISHGOOD",
                                vheader: Ext.encode(dtform),
                                vdetail: "",
                              });
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                          load: function (cmp) {
                            try {
                              console.log("proses panggil data proses bom");
                              var GRIDsync_doc_sa_draft_prosesbom = Ext.ComponentQuery.query("FRMsync_doc_sa_draft grid[pid=GRIDsync_doc_sa_draft_prosesbom]")[0];
                              GRIDsync_doc_sa_draft_prosesbom.getStore().load();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      },
                      plugins: ["filterfield", "gridexporter"],
                      viewConfig: {
                        enableTextSelection: true,
                      },
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE_NO", dataIndex: "INVOICE_NO" },
                        { sortable: true, width: 60, filter: { xtype: "textfield" }, header: "SERI ", dataIndex: "PARTSEQNO" },
                        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "ASSYCODE", dataIndex: "ASSYCODE" },
                        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "ASSYNO", dataIndex: "ASSYNO" },
                        { sortable: true, width: 65, filter: { xtype: "textfield" }, header: "QTY", dataIndex: "QTY" },
                        { sortable: true, width: 65, filter: { xtype: "textfield" }, header: "UNIT", dataIndex: "UNIT" },
                        { sortable: true, width: 65, filter: { xtype: "textfield" }, header: "CURR", dataIndex: "CURR" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "PRICE", dataIndex: "PRICE", renderer: "formatAmount", align: "right" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "AMOUNT", dataIndex: "AMOUNT", renderer: "formatAmount", align: "right" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "NETKGS", dataIndex: "NETKGS", renderer: "formatAmount", align: "right" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "GROSSKGS", dataIndex: "GROSSKGS", renderer: "formatAmount", align: "right" },
                        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "HSCODE", dataIndex: "HSCODE" },
                        { sortable: true, width: 300, filter: { xtype: "textfield" }, header: "PART NAME", dataIndex: "PARTNAME" },
                      ],
                      bbar: {
                        xtype: "pagingtoolbar",
                        displayInfo: true,
                        displayMsg: "Displaying topics {0} - {1} of {2}",
                        emptyMsg: "No topics to display",
                      },
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          items: [
                            "-",
                            {
                              xtype: "button",
                              text: "Download",
                              handler: "exportTo_sa_draft_finishgood",
                              icon: vconfig.getstyle + "icon/exceldownload.png",
                              cfg: {
                                type: "excel07",
                                ext: "xlsx",
                              },
                            },
                          ],
                          // other options....
                        },
                      ],
                    },
                  ],
                },
                {
                  title: "PROSES BOM",
                  layout: { type: "vbox", pack: "start", align: "stretch" },
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDsync_doc_sa_draft_prosesbom",
                      emptyText: "No Matching Records",
                      autoScroll: true,
                      flex: 1,
                      store: {
                        autoLoad: false,
                        remoteSort: false,
                        remoteFilter: false,
                        pageSize: 0,
                        fields: [
                          { name: "INVOICE_NO", type: "string" },
                          { name: "ASSYCODE", type: "string" },
                          { name: "SERI_BARANG", type: "int" },
                          { name: "QTY", type: "float" },
                          { name: "CV", type: "string" },
                          { name: "PROD_DATE", type: "string" },
                          { name: "PART_NO", type: "string" },
                          { name: "QTY_BOM", type: "float" },
                          { name: "QTY_USAGE", type: "float" },
                          {
                            name: "GROUPDATA",
                            type: "string",
                            convert: function (val, rec) {
                              var dt = rec.data;
                              return "INV : " + dt.INVOICE_NO + " ASSY: " + dt.ASSYCODE + " SERI: " + dt.SERI_BARANG + " CV: " + dt.CV + " PRODUCTION: " + dt.PROD_DATE;
                            },
                          },
                        ],
                        groupField: "GROUPDATA",
                        proxy: {
                          type: "ajax",
                          disableCaching: false,
                          noCache: false,
                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                          actionMethods: { read: "POST" },
                          url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
                              var FRMsync_doc_sa_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_draft form")[0];
                              var dtform = FRMsync_doc_sa_draft.getValues(false, false, false, true);
                              operation.setParams({
                                method: "process_data",
                                vmodule: "PROSES_BOM",
                                vheader: Ext.encode(dtform),
                                vdetail: "",
                              });
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                          load: function (cmp) {
                            try {
                              console.log("proses panggil data proses produksi");
                              var GRIDsync_doc_sa_draft_hasilproduksi = Ext.ComponentQuery.query("FRMsync_doc_sa_draft grid[pid=GRIDsync_doc_sa_draft_hasilproduksi]")[0];
                              GRIDsync_doc_sa_draft_hasilproduksi.getStore().load();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      },
                      plugins: ["filterfield", "gridexporter"],
                      viewConfig: {
                        enableTextSelection: true,
                      },
                      features: [
                        {
                          ftype: "groupingsummary",
                          startCollapsed: false,
                          groupHeaderTpl: 'GROUPDATA: {name} ({rows.length} Item{[values.rows.length > 1 ? "s" : ""]})',
                        },
                      ],
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE", dataIndex: "INVOICE_NO" },
                        { sortable: true, width: 70, filter: { xtype: "textfield" }, header: "ASSYCODE", dataIndex: "ASSYCODE" },
                        { sortable: true, width: 50, filter: { xtype: "textfield" }, header: "SERI", dataIndex: "PARTSEQNO" },
                        { sortable: true, width: 70, filter: { xtype: "textfield" }, header: "QTY NP", renderer: "formatQty", align: "right", dataIndex: "QTY_NP" },
                        { sortable: true, width: 65, filter: { xtype: "textfield" }, header: "CV", dataIndex: "CV" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "PROD DATE", dataIndex: "PROD_DATE" },
                        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "PART NO", dataIndex: "PART_NO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "QTY/BOM", renderer: "formatQty2", align: "right", dataIndex: "QTY_BOM" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "USAGE", renderer: "formatQty2", align: "right", dataIndex: "QTY_USAGE" },
                      ],
                      bbar: {
                        xtype: "pagingtoolbar",
                        displayInfo: true,
                        displayMsg: "Displaying topics {0} - {1} of {2}",
                        emptyMsg: "No topics to display",
                      },
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          items: [
                            "-",
                            {
                              xtype: "button",
                              text: "Download",
                              handler: "exportTo_sa_draft_prosesbom",
                              icon: vconfig.getstyle + "icon/exceldownload.png",
                              cfg: {
                                type: "excel07",
                                ext: "xlsx",
                              },
                            },
                          ],
                          // other options....
                        },
                      ],
                    },
                  ],
                },
                {
                  title: "HASIL PRODUKSI",
                  layout: { type: "vbox", pack: "start", align: "stretch" },
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDsync_doc_sa_draft_hasilproduksi",
                      emptyText: "No Matching Records",
                      autoScroll: true,
                      flex: 1,
                      store: {
                        autoLoad: false,
                        remoteSort: false,
                        remoteFilter: false,
                        pageSize: 0,
                        proxy: {
                          type: "ajax",
                          disableCaching: false,
                          noCache: false,
                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                          actionMethods: { read: "POST" },
                          url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
                              var FRMsync_doc_sa_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_draft form")[0];
                              var dtform = FRMsync_doc_sa_draft.getValues(false, false, false, true);
                              operation.setParams({
                                method: "process_data",
                                vmodule: "DATA_PRODUKSI",
                                vheader: Ext.encode(dtform),
                                vdetail: "",
                              });
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                          load: function (cmp) {
                            try {
                              console.log("proses panggil data sub assy");
                              var GRIDsync_doc_sa_draft_subassy = Ext.ComponentQuery.query("FRMsync_doc_sa_draft grid[pid=GRIDsync_doc_sa_draft_subassy]")[0];
                              GRIDsync_doc_sa_draft_subassy.getStore().load();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      },
                      plugins: ["filterfield", "gridexporter"],
                      viewConfig: {
                        enableTextSelection: true,
                      },
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE", dataIndex: "INVOICE_NO" },
                        { sortable: true, width: 70, filter: { xtype: "textfield" }, header: "ASSYCODE", dataIndex: "ASSYCODE" },
                        { sortable: true, width: 50, filter: { xtype: "textfield" }, header: "SERI", dataIndex: "PARTSEQNO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "USAGE", renderer: "formatQty2", align: "right", dataIndex: "QTY_USAGE" },
                        { sortable: true, width: 65, filter: { xtype: "textfield" }, header: "CV", dataIndex: "CV" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "PROD DATE", dataIndex: "PROD_DATE" },
                        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "PART NO", dataIndex: "PART_NO" },
                        { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "WIP-INVOICE", dataIndex: "WIPOUT_INVOICE_NO" },
                        { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "WIP-DATE", dataIndex: "WIPOUT_DATE" },
                        { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "WIP-PART", dataIndex: "WIPOUT_MAPP_PARTNO" },
                        { sortable: true, width: 65, filter: { xtype: "textfield" }, header: "SUBASSY", dataIndex: "WIPOUT_IS_FROM_AW" },
                        { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "NO AJU", dataIndex: "WIPOUT_NOMOR_AJU" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "TGL AJU", dataIndex: "WIPOUT_TANGGAL_AJU" },
                      ],
                      bbar: {
                        xtype: "pagingtoolbar",
                        displayInfo: true,
                        displayMsg: "Displaying topics {0} - {1} of {2}",
                        emptyMsg: "No topics to display",
                      },
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          items: [
                            "-",
                            {
                              xtype: "button",
                              text: "Download",
                              handler: "exportTo_sa_draft_hasilproduksi",
                              icon: vconfig.getstyle + "icon/exceldownload.png",
                              cfg: {
                                type: "excel07",
                                ext: "xlsx",
                              },
                            },
                          ],
                          // other options....
                        },
                      ],
                    },
                  ],
                },
                {
                  title: "PROSES SUBASSY",
                  layout: { type: "vbox", pack: "start", align: "stretch" },
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDsync_doc_sa_draft_subassy",
                      emptyText: "No Matching Records",
                      autoScroll: true,
                      flex: 1,
                      store: {
                        autoLoad: false,
                        remoteSort: false,
                        remoteFilter: false,
                        pageSize: 0,
                        proxy: {
                          type: "ajax",
                          disableCaching: false,
                          noCache: false,
                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                          actionMethods: { read: "POST" },
                          url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
                              var FRMsync_doc_sa_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_draft form")[0];
                              var dtform = FRMsync_doc_sa_draft.getValues(false, false, false, true);
                              operation.setParams({
                                method: "process_data",
                                vmodule: "DATA_SUBASSY",
                                vheader: Ext.encode(dtform),
                                vdetail: "",
                              });
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                          load: function (cmp) {
                            try {
                              console.log("proses panggil data import");
                              var GRIDsync_doc_sa_draft_import = Ext.ComponentQuery.query("FRMsync_doc_sa_draft grid[pid=GRIDsync_doc_sa_draft_import]")[0];
                              GRIDsync_doc_sa_draft_import.getStore().load();
                              var GRIDsync_doc_sa_draft_lokal = Ext.ComponentQuery.query("FRMsync_doc_sa_draft grid[pid=GRIDsync_doc_sa_draft_lokal]")[0];
                              GRIDsync_doc_sa_draft_lokal.getStore().load();
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      },
                      plugins: ["filterfield", "gridexporter"],
                      viewConfig: {
                        enableTextSelection: true,
                      },
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "INVOICE", dataIndex: "INVOICE_NO" },
                        { sortable: true, width: 70, filter: { xtype: "textfield" }, header: "ASSYCODE", dataIndex: "ASSYCODE" },
                        { sortable: true, width: 50, filter: { xtype: "textfield" }, header: "SERI", dataIndex: "PARTSEQNO" },

                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "WIP INVOICE", dataIndex: "WIPOUT_INVOICE_NO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "WIP PART", dataIndex: "WIPOUT_MAPP_PARTNO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "WIP_QTY", dataIndex: "QTY_USAGE" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "ARTICLE", dataIndex: "ARTICLE_CODE" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "LOTNO", dataIndex: "DELIVERY_LOT_NO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "DELIVERY DATE", dataIndex: "DELIVERY_DATE" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "MPQ", dataIndex: "STOCK_MPQ" },

                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "SUB INVOICE", dataIndex: "SUBASSY_INVOICE_NO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "SUB OUTDATE", dataIndex: "SUBASSY_OUTDATE" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "SUB PARTNO", dataIndex: "SUBASSY_PART_NO" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "SUB MAPPPART", dataIndex: "SUBASSY_MAPP_PARTNO" },

                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "SUB AJU", dataIndex: "SUBASSY_NOMOR_AJU" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "SUB BCTYPE", dataIndex: "SUBASSY_BC_TYPE" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "TOTAL USAGE", dataIndex: "TOTAL_USAGE" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "SUB QTY", dataIndex: "SUBASSY_QTY" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "PROPOSIONAL", dataIndex: "PROPOSIONAL_QTY" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "ACTUAL", dataIndex: "ACTUAL_USAGE" },
                      ],
                      bbar: {
                        xtype: "pagingtoolbar",
                        displayInfo: true,
                        displayMsg: "Displaying topics {0} - {1} of {2}",
                        emptyMsg: "No topics to display",
                      },
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          items: [
                            "-",
                            {
                              xtype: "button",
                              text: "Download",
                              handler: "exportTo_sa_draft_subassy",
                              icon: vconfig.getstyle + "icon/exceldownload.png",
                              cfg: {
                                type: "excel07",
                                ext: "xlsx",
                              },
                            },
                          ],
                          // other options....
                        },
                      ],
                    },
                  ],
                },
                {
                  title: "BAHAN BAKU IMPORT",
                  layout: { type: "vbox", pack: "start", align: "stretch" },
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDsync_doc_sa_draft_import",
                      emptyText: "No Matching Records",
                      autoScroll: true,
                      flex: 1,
                      store: {
                        autoLoad: false,
                        remoteSort: false,
                        remoteFilter: false,
                        pageSize: 0,
                        proxy: {
                          type: "ajax",
                          disableCaching: false,
                          noCache: false,
                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                          actionMethods: { read: "POST" },
                          url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
                              var FRMsync_doc_sa_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_draft form")[0];
                              var dtform = FRMsync_doc_sa_draft.getValues(false, false, false, true);
                              operation.setParams({
                                method: "process_data",
                                vmodule: "DATA_IMPORT",
                                vheader: Ext.encode(dtform),
                                vdetail: "",
                              });
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      },
                      plugins: ["filterfield", "gridexporter"],
                      viewConfig: {
                        enableTextSelection: true,
                      },
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "SA", dataIndex: "SANO" },
                        { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "SA-INVOICE", dataIndex: "INVOICE_NO" },
                        { sortable: true, width: 70, filter: { xtype: "textfield" }, header: "ASSYCODE", dataIndex: "ASSYCODE" },
                        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "SERI", dataIndex: "PARTSEQNO" },
                        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "SERI-BAHANBAKU", dataIndex: "SERI_BAHANBAKU" },
                        { sortable: true, width: 75, filter: { xtype: "textfield" }, header: "QTY", dataIndex: "QTY", align: "right", renderer: "formatQty2" },
                        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "INVOICE", dataIndex: "BC_INVOICE_NO" },
                        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "PART NO", dataIndex: "BC_PART_NO" },
                        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "BC_TYPE", dataIndex: "BC_TYPE" },
                        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "NOMOR AJU", dataIndex: "BC_NOMOR_AJU" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "TANGGAL AJU", dataIndex: "BC_TANGGAL_AJU" },
                      ],
                      bbar: {
                        xtype: "pagingtoolbar",
                        displayInfo: true,
                        displayMsg: "Displaying topics {0} - {1} of {2}",
                        emptyMsg: "No topics to display",
                      },
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          items: [
                            "-",
                            {
                              xtype: "button",
                              text: "Download",
                              handler: "exportTo_sa_draft_import",
                              icon: vconfig.getstyle + "icon/exceldownload.png",
                              cfg: {
                                type: "excel07",
                                ext: "xlsx",
                              },
                            },
                          ],
                          // other options....
                        },
                      ],
                    },
                  ],
                },
                {
                  title: "BAHAN BAKU LOKAL",
                  layout: { type: "vbox", pack: "start", align: "stretch" },
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDsync_doc_sa_draft_lokal",
                      emptyText: "No Matching Records",
                      autoScroll: true,
                      flex: 1,
                      store: {
                        autoLoad: false,
                        remoteSort: false,
                        remoteFilter: false,
                        pageSize: 0,
                        proxy: {
                          type: "ajax",
                          disableCaching: false,
                          noCache: false,
                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                          actionMethods: { read: "POST" },
                          url: vconfig.service_api + "sync_doc_sa/sync_doc_sas",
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
                              var FRMsync_doc_sa_draft = Ext.ComponentQuery.query("FRMsync_doc_sa_draft form")[0];
                              var dtform = FRMsync_doc_sa_draft.getValues(false, false, false, true);
                              operation.setParams({
                                method: "process_data",
                                vmodule: "DATA_LOKAL",
                                vheader: Ext.encode(dtform),
                                vdetail: "",
                              });
                            } catch (ex) {
                              COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                            }
                          },
                        },
                      },
                      plugins: ["filterfield", "gridexporter"],
                      viewConfig: {
                        enableTextSelection: true,
                      },
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "SA", dataIndex: "SANO" },
                        { sortable: true, width: 120, filter: { xtype: "textfield" }, header: "SA-INVOICE", dataIndex: "INVOICE_NO" },
                        { sortable: true, width: 70, filter: { xtype: "textfield" }, header: "ASSYCODE", dataIndex: "ASSYCODE" },
                        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "SERI", dataIndex: "PARTSEQNO" },
                        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "SERI-BAHANBAKU", dataIndex: "SERI_BAHANBAKU" },
                        { sortable: true, width: 75, filter: { xtype: "textfield" }, header: "QTY", dataIndex: "QTY", align: "right", renderer: "formatQty2" },
                        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "INVOICE", dataIndex: "BC_INVOICE_NO" },
                        { sortable: true, width: 150, filter: { xtype: "textfield" }, header: "PART NO", dataIndex: "BC_PART_NO" },
                        { sortable: true, width: 80, filter: { xtype: "textfield" }, header: "BC_TYPE", dataIndex: "BC_TYPE" },
                        { sortable: true, width: 200, filter: { xtype: "textfield" }, header: "NOMOR AJU", dataIndex: "BC_NOMOR_AJU" },
                        { sortable: true, width: 100, filter: { xtype: "textfield" }, header: "TANGGAL AJU", dataIndex: "BC_TANGGAL_AJU" },
                      ],
                      bbar: {
                        xtype: "pagingtoolbar",
                        displayInfo: true,
                        displayMsg: "Displaying topics {0} - {1} of {2}",
                        emptyMsg: "No topics to display",
                      },
                      dockedItems: [
                        {
                          xtype: "toolbar",
                          dock: "top",
                          items: [
                            "-",
                            {
                              xtype: "button",
                              text: "Download",
                              handler: "exportTo_sa_draft_lokal",
                              icon: vconfig.getstyle + "icon/exceldownload.png",
                              cfg: {
                                type: "excel07",
                                ext: "xlsx",
                              },
                            },
                          ],
                          // other options....
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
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
        { xtype: "button", pid: "btsave", text: "Save", icon: vconfig.getstyle + "icon/save.ico", tooltip: "Save Data" },
      ],
      // other options....
    },
  ],
  listeners: {
    afterlayout: function (cmp) {
      try {
        //
        console.log("Layout draft di show");
      } catch (ex) {
        COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
      }
    },
  },
});
