Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.dokumen_draft.Cdokumen_draft", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cdokumen_draft",
  init: function (view) {
    this.control({
      "aw_dokumen_draft button[pid=btsearch]": { click: this.btsearch_click },
      "aw_dokumen_draft button[pid=btsearch_invoice]": { click: this.btsearch_invoice_click },
      "aw_dokumen_draft button[pid=bttambah_dokumen]": { click: this.bttambah_dokumen_click },

      "aw_dokumen_draft combobox[name=CBO_BC]": { select: this.CBO_BC_select },
      "aw_dokumen_draft button[pid=btsavedokumendraft]": { click: this.btsavedokumendraft_click },

      "popup_invoice button[pid=btselect_invoice_draft]": { click: this.btselect_invoice_draft_click },
    });
    this.listen({
      store: {},
    });
    this.var_global = {
      jwt: localStorage.getItem("ST_NJC_JWT"),
    };
    this.var_definition = {};
    this.renderpage();
  },
  formatamount: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  formatqty: function (value) {
    var text = Ext.util.Format.number(value, "0,000/i");
    return text;
  },
  renderpage: function () {
    try {
      console.log("renderer Cproses_out");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btupdate_hs: function (xgrid, rowIndex) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var vdt = xgrid.getStore().getAt(rowIndex).data;
      var popup = Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.dokumen_draft.popup_master", {
        extend: "Ext.window.Window",
        alias: "widget.FRMmst_wear_n_tear",
        reference: "FRMmst_wear_n_tear",
        title: "Master Spare Part Item",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        //y: -110,
        bodyPadding: "5 5 5 5",
        flex: 1,
        height: 410,
        width: 1000,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "form",
            frame: false,
            border: false,
            fieldDefaults: {
              labelAlign: "left",
              labelWidth: 70,
              margin: "0 10 5 0",
            },
            items: [
              {
                xtype: "container",
                layout: "hbox",
                bodyPadding: "5 0 0 5",
                items: [
                  {
                    xtype: "container",
                    layout: "vbox",
                    margin: "5 0 0 0",
                    items: [
                      { xtype: "textfield", labelWidth: 120, width: 400, fieldLabel: "ITEM CODE", name: "PART_NO", fieldCls: "fieldinput", maxLength: 70, readOnly: false },
                      { xtype: "textfield", labelWidth: 120, width: 400, fieldLabel: "BC CODE", name: "PART_SAPNO", fieldCls: "fieldinput", maxLength: 70, readOnly: false },
                      { xtype: "textfield", labelWidth: 120, width: 400, fieldLabel: "ARTICLE CODE", name: "PART_ALIAS", fieldCls: "fieldinput", maxLength: 70, readOnly: false },
                      {
                        xtype: "container",
                        layout: "hbox",
                        items: [
                          { xtype: "textfield", labelWidth: 120, width: 370, fieldLabel: "ITEM NAME", name: "BASE_PART", fieldCls: "fieldinput", readOnly: true },
                        ],
                      },
                      { xtype: "textfield", labelWidth: 120, width: 400, fieldLabel: "MODEL n MAKER", name: "PART_NAME", fieldCls: "fieldinput", maxLength: 100, readOnly: false },
                      { xtype: "textarea", labelWidth: 120, width: 400, fieldLabel: "PART DESCRIPTION", name: "PART_DESCRIPTION", fieldCls: "fieldinput", maxLength: 120, readOnly: false },

                      { xtype: "numberfield", labelWidth: 120, width: 200, fieldLabel: "PART MIN QTY", name: "PART_MIN_QTY", fieldCls: "fieldinput", value: "0", minValue: 0, readOnly: false },
                      { xtype: "numberfield", labelWidth: 120, width: 200, fieldLabel: "PART SVC LEVEL", name: "PART_SVC_LEVEL", value: "0", fieldCls: "fieldinput", minValue: 0, readOnly: false },
                      { xtype: "tbspacer", height: 10 },
                    ],
                  },
                  {
                    xtype: "container",
                    layout: "vbox",
                    items: [
                      {
                        xtype: "container",
                        layout: "hbox",
                        items: [
                          { xtype: "textfield", labelWidth: 120, width: 370, fieldLabel: "NOMOR HS", name: "NOMOR_HS", fieldCls: "fieldinput", readOnly: true },
                          {
                            xtype: "button",
                            //handler: me.btsearch_click,
                            pid: "btsearch",
                            module: "module_nomorhs",
                            popupwidth: 1000,
                            vdata: {
                              title: "NOMOR HS",
                              popupwidth: 0.6,
                              popupheight: 0.6,
                              modulename: "module_nomorhs",
                              tofield: {
                                NOMOR_HS: "NOMOR_HS",
                              },
                            },

                            icon: vconfig.getstyle + "icon/search.ico",
                            tooltip: "search",
                          },
                        ],
                      },
                      {
                        xtype: "container",
                        layout: "hbox",
                        items: [
                          { xtype: "textfield", labelWidth: 120, width: 370, fieldLabel: "PART UOM", name: "PART_UOM", fieldCls: "fieldinput", readOnly: true },
                          {
                            xtype: "button",
                            pid: "btsearch",
                            module: "module_partuom",
                            popupwidth: 800,
                            vdata: {
                              title: "PART UOM",
                              popupwidth: 0.3,
                              popupheight: 0.6,
                              modulename: "module_partuom",
                              tofield: {
                                PART_UOM: "MODE_CODE",
                              },
                            },

                            icon: vconfig.getstyle + "icon/search.ico",
                            tooltip: "search",
                          },
                        ],
                      },
                      {
                        xtype: "container",
                        layout: "hbox",
                        items: [
                          { xtype: "textfield", labelWidth: 120, width: 370, fieldLabel: "PART GROUP", name: "PART_GROUP", fieldCls: "fieldinput", readOnly: true },
                          {
                            xtype: "button",
                            pid: "btsearch",
                            module: "module_partgroup",
                            popupwidth: 800,
                            vdata: {
                              title: "PART GROUP",
                              popupwidth: 0.3,
                              popupheight: 0.6,
                              modulename: "module_partgroup",
                              tofield: {
                                PART_GROUP: "MODE_CODE",
                              },
                            },

                            icon: vconfig.getstyle + "icon/search.ico",
                            tooltip: "search",
                          },
                        ],
                      },
                      {
                        xtype: "container",
                        layout: "hbox",
                        items: [
                          { xtype: "textfield", labelWidth: 120, width: 370, fieldLabel: "PART CATEGORY", name: "PART_CATEGORY", fieldCls: "fieldinput", readOnly: true },
                          {
                            xtype: "button",
                            pid: "btsearch",
                            module: "module_partcategory",
                            popupwidth: 800,
                            vdata: {
                              title: "PART CATEGORY",
                              popupwidth: 0.3,
                              popupheight: 0.6,
                              modulename: "module_partcategory",
                              tofield: {
                                PART_CATEGORY: "MODE_CODE",
                              },
                            },
                            icon: vconfig.getstyle + "icon/search.ico",
                            tooltip: "search",
                          },
                        ],
                      },

                      {
                        xtype: "container",
                        layout: "hbox",
                        items: [
                          { xtype: "textfield", labelWidth: 120, width: 370, fieldLabel: "COA", name: "PART_TYPE", fieldCls: "fieldinput", readOnly: true },
                          {
                            xtype: "button",
                            pid: "btsearch",
                            module: "module_parttype",
                            popupwidth: 800,
                            vdata: {
                              title: "COA",
                              popupwidth: 0.3,
                              popupheight: 0.6,
                              modulename: "module_parttype",
                              tofield: {
                                PART_TYPE: "MODE_CODE",
                              },
                            },

                            icon: vconfig.getstyle + "icon/search.ico",
                            tooltip: "search",
                          },
                        ],
                      },
                      { xtype: "textfield", labelWidth: 120, width: 400, fieldLabel: "RUANG", name: "FLAG02", fieldCls: "fieldinput", maxLength: 100, readOnly: false },
                      { xtype: "textfield", labelWidth: 120, width: 400, fieldLabel: "BICC_ID", name: "FLAG01", fieldCls: "fieldinput", maxLength: 100, readOnly: false, hidden: true, },
                      { xtype: "textfield", labelWidth: 120, width: 400, fieldLabel: "RACK NO", name: "RACK_NO", fieldCls: "fieldinput", maxLength: 30, readOnly: false },
                      { xtype: "checkbox", labelWidth: 120, width: 200, fieldLabel: "IS PART CONSUMABLE", name: "PART_CONSUMABLE", fieldCls: "checkbox", readOnly: false },
                      { xtype: "checkbox", labelWidth: 120, width: 200, fieldLabel: "IS PARTLIST", name: "IS_PARTLIST", fieldCls: "checkbox", readOnly: false },
                      { xtype: "checkbox", labelWidth: 120, width: 200, fieldLabel: "IS BOM", name: "IS_BOM", fieldCls: "checkbox", readOnly: false },
                      { xtype: "checkbox", labelWidth: 120, width: 200, fieldLabel: "IS AUTO OUT", name: "IS_AUTO_OUT", fieldCls: "checkbox", readOnly: false },
                    ],
                  }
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
              { xtypeL: "tbspacer", width: 5 },
              { xtype: "button", text: "Simpan", handler: "btsimpan_draft_click", icon: vconfig.getstyle + "icon/save.gif", tooltip: "Proses Simpan Data Master Part/Item" },
            ],
            // other options....
          },
        ],
        listeners: {
          afterrender: function () {
            var GRIDdata = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDsumberdata]")[0];
            var vdt = xgrid.getStore().getAt(rowIndex).data;
            var FRM = Ext.ComponentQuery.query("FRMmst_wear_n_tear form")[0];
            var params = Ext.encode({
              method: "edit",
              data: vdt,
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "mst_wear_n_tear/mst_wear_n_tear", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success == "true") {
                COMP.TipToast.toast("Info", val.message, { cls: "info", delay: 2000 });
                var vdtload = val.data;
                FRM.getForm().reset();
                FRM.getForm().setValues(vdtload);
              }
            }, this);
          }
        },
      });
      COMP.run.getmodulepopup("popup_master", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  setfield_input: function (tofield, rec) {
    try {
      var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
      Ext.iterate(tofield, function (key, value) {
        var nfield = Ext.ComponentQuery.query("field[name=" + key + "]")[0];
        nfield.setValue(rec.data[value]);
      });
      popup.close();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btsearch_click: function (btn) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.dokumen_draft.popup_btsearch", {
        extend: "Ext.window.Window",
        alias: "widget.popup_btsearch",
        reference: "popup_btsearch",
        title: btn.vdata.title,
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * btn.vdata.popupwidth,
        height: mainpanel.getHeight() * btn.vdata.popupheight,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_selectsupplier",
            emptyText: "No Matching Records",
            autoScroll: true,
            flex: 1,
            plugins: ["filterfield"],
            viewConfig: {
              enableTextSelection: true,
            },
            store: me.btsearch_store(btn.vdata.modulename),
            columns: me.btsearch_column(btn.vdata.modulename),
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: function (dv, rec, item, index, e) {
                var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                Ext.iterate(btn.vdata.tofield, function (key, value) {
                  var nfield = Ext.ComponentQuery.query("field[name=" + key + "]")[0];
                  nfield.setValue(rec.data[value]);
                });
                popup.close();
                return;
              },
              /*
                itemdblclick: function (dv, rec, item, index, e) {
                  switch (btn.vdata.modulename) {
                    case "supplier":
                      var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
                      var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                      FRM.getForm().setValues({
                        KODE_INTERNAL: rec.data.MAPP_SUPPLIER,
                        NAMA: rec.data.NAMA,
                        ALAMAT: rec.data.ALAMAT,
                        KODE_NEGARA: rec.data.KODE_NEGARA,
                        NAMA_NEGARA: rec.data.URAIAN_NEGARA,
                        VENDOR: rec.data.VENDOR,
                      });
                      popup.close();
                      return;
                    case "referensi_negara":
                      var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
                      var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                      FRM.getForm().setValues({
                        KODE_BENDERA: rec.data.KODE_NEGARA,
                        KODE_BENDERANAME: rec.data.URAIAN_NEGARA,
                      });
                      popup.close();
                      return;
                    case "pelabuhan_muat":
                      var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
                      var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                      FRM.getForm().setValues({
                        KODE_PEL_MUAT: rec.data.KODE_PELABUHAN,
                        KODE_PEL_MUATNAME: rec.data.URAIAN_PELABUHAN,
                      });
                      popup.close();
                      return;
                    case "pelabuhan_transit":
                      var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
                      var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                      FRM.getForm().setValues({
                        KODE_PEL_TRANSIT: rec.data.KODE_PELABUHAN,
                        KODE_PEL_TRANSITNAME: rec.data.URAIAN_PELABUHAN,
                      });
                      popup.close();
                      return;
                    case "pelabuhan_bongkar":
                      var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
                      var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                      FRM.getForm().setValues({
                        KODE_PEL_BONGKAR: rec.data.KODE_PELABUHAN,
                        KODE_PEL_BONGKARNAME: rec.data.URAIAN_PELABUHAN,
                      });
                      popup.close();
                      return;
                    case "module_nomorhs":
                      var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
                      var popup = Ext.ComponentQuery.query("popup_btsearch")[0];
                      Ext.iterate(btn.vdata.tofield, function (key, value) {
                        var nfield = Ext.ComponentQuery.query("field[name=" + key + "]")[0];
                        nfield.setValue(rec.data[value]);
                      });
                      popup.close();
                      return;
  
                    default:
                      var popup = Ext.ComponentQuery.query("popup_search")[0];
                      Ext.iterate(btn.vdata.tofield, function (key, value) {
                        var nfield = Ext.ComponentQuery.query("field[name=" + key + "]")[0];
                        nfield.setValue(rec.data[value]);
                      });
                      popup.close();
                      return;
                  }
                }, */
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_btsearch", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_column: function (modulename) {
    try {
      switch (modulename) {
        case "supplier":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "VENDOR", dataIndex: "VENDOR", sortable: true, width: 80, filter: { xtype: "textfield" } },
            { header: "KODE", dataIndex: "MAPP_SUPPLIER", sortable: true, width: 80, filter: { xtype: "textfield" } },
            { header: "NAMA", dataIndex: "NAMA", sortable: true, width: 250, filter: { xtype: "textfield" } },
            { header: "ALAMAT", dataIndex: "ALAMAT", sortable: true, width: 300, filter: { xtype: "textfield" } },
            { header: "KODE", dataIndex: "KODE_NEGARA", sortable: true, width: 50, filter: { xtype: "textfield" } },
            { header: "NEGARA", dataIndex: "URAIAN_NEGARA", sortable: true, width: 75, filter: { xtype: "textfield" } },
            { header: "NPWP", dataIndex: "NPWP", sortable: true, width: 100, filter: { xtype: "textfield" } },
          ];
        case "referensi_negara":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "KODE", dataIndex: "KODE_NEGARA", sortable: true, width: 80, filter: { xtype: "textfield" } },
            { header: "URAIAN", dataIndex: "URAIAN_NEGARA", sortable: true, flex: 1, filter: { xtype: "textfield" } },
          ];
        case "kppbcpengawas":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "KODE", dataIndex: "KODE_KANTOR", sortable: true, width: 80, filter: { xtype: "textfield" } },
            { header: "URAIAN", dataIndex: "URAIAN_KANTOR", sortable: true, flex: 1, filter: { xtype: "textfield" } },
          ];
        case "pelabuhan_muat":
        case "pelabuhan_transit":
        case "pelabuhan_bongkar":
          return [
            { xtype: "rownumberer", width: 40 },
            { header: "KODE", dataIndex: "KODE_PELABUHAN", sortable: true, width: 80, filter: { xtype: "textfield" } },
            { header: "URAIAN", dataIndex: "URAIAN_PELABUHAN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
          ];
        case "module_nomorhs":
          return [
            { header: "NOMOR HS", dataIndex: "NOMOR_HS", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF BM", dataIndex: "TARIF_BM", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF CUKAI", dataIndex: "TARIF_CUKAI", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF PPH", dataIndex: "TARIF_PPH", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF PPN", dataIndex: "TARIF_PPN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF PPNBM", dataIndex: "TARIF_PPNBM", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "DESCRIPTION", dataIndex: "DESCRIPTION", sortable: true, width: 400, filter: { xtype: "textfield" } },

          ];
        case "module_partbase":
          return [{ header: "BASE PART", dataIndex: "MODE_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } }];
        case "module_parttype":
          return [{ header: "TYPE PART", dataIndex: "MODE_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } }];
        case "module_partcategory":
          return [{ header: "CATEGORY PART", dataIndex: "MODE_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } }];
        case "module_partgroup":
          return [{ header: "GROUP PART", dataIndex: "MODE_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } }];
        case "module_partuom":
          return [
            { header: "UOM CODE", dataIndex: "KODE_SATUAN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "UOM DESC", dataIndex: "URAIAN_SATUAN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "UOM BICC", dataIndex: "KODE_BICC", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "UOM WMS", dataIndex: "KODE_WMS", sortable: true, flex: 1, filter: { xtype: "textfield" } },
          ];
        case "module_partkemasan":
          return [
            { header: "KEMASAN ", dataIndex: "KODE_KEMASAN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "URAIAN", dataIndex: "URAIAN_KEMASAN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "KODE BICC", dataIndex: "KODE_BICC", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "KODE WMS", dataIndex: "KODE_WMS", sortable: true, flex: 1, filter: { xtype: "textfield" } }];
        default:
          return false;
      }
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_store: function (modulename) {
    try {
      switch (modulename) {
        case "supplier":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 0,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tnes",
              extraParams: {
                method: "read_draft_supplier",
                module: "aw",
              },
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        case "referensi_negara":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 0,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "referensi_negara/referensi_negaras",
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        case "pelabuhan_muat":
        case "pelabuhan_transit":
        case "pelabuhan_bongkar":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 20,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "referensi_pelabuhan/referensi_pelabuhans",
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        case "module_nomorhs":
          return {
            autoLoad: true,
            remoteSort: true,
            remoteFilter: true,
            pageSize: 20,
            proxy: {
              type: "ajax",
              disableCaching: false,
              noCache: false,
              headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
              actionMethods: { read: "POST" },
              url: vconfig.service_api + "module_nomorhs/module_nomorhss",
              reader: {
                type: "json",
                rootProperty: "Rows",
                totalProperty: "TotalRows",
                successProperty: "success",
              },
            },
          };
        default:
          return false;
      }
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_invoice_click: function () {
    try {
      var me = this;
      var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);


      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.dokumen_draft.popup_invoice", {
        extend: "Ext.window.Window",
        alias: "widget.popup_invoice",
        reference: "popup_invoice",
        title: "Pilih Invoice",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.5,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF; margin:5px 5px 5px 5px !important;",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_invoice_select",
            emptyText: "No Matching Records",
            autoScroll: true,
            flex: 1,
            plugins: ["filterfield"],
            viewConfig: {
              enableTextSelection: true,
            },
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
                url: vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tnes",
                extraParams: {
                  method: "read_draft_selectinvoice",
                  module: "aw",
                  KODE_INTERNAL: MAIN_dtval.KODE_INTERNAL,
                  BC_TYPE: MAIN_dtval.CBO_BC,
                },
                reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
                },
              },
            },
            selType: "checkboxmodel",
            simpleSelect: true,
            columns: [
              { header: "INVOICE", dataIndex: "INVOICE_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "INVOICE DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "NO KED", dataIndex: "NO_KED", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "BL", dataIndex: "BL_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "BL DATE", dataIndex: "BL_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "CUR MONEY", dataIndex: "CURRENT_MONEY", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "CARA BAYAR", dataIndex: "CARA_BAYAR", sortable: true, width: 100, filter: { xtype: "textfield" } },
            ],
            tbar: ["-", { xtype: "button", pid: "btselect_invoice_draft", text: "Pilih Invoice", icon: vconfig.getstyle + "icon/check.png", tooltip: "Pilih Invoice" }],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: "select_invoice_draft",
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_invoice", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btselect_invoice_draft_click: function () {
    try {
      var me = this;
      var popup = Ext.ComponentQuery.query("popup_invoice")[0];
      var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
      var GRIDsumberdata = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDsumberdata]")[0];
      var GRIDinvoicedata = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDinvoice_dokumen_draft]")[0];
      var GRIDhasilgenerate = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDhasilgenerate]")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);
      var GRIDinvoice = Ext.ComponentQuery.query("popup_invoice grid[pid=GRIDpopup_invoice_select]")[0];
      var dtselect = GRIDinvoice.getSelectionModel().getSelection();
      var list_invoice = [];
      Ext.each(dtselect, function (item) {
        list_invoice.push({
          INVOICE_NO: item.data.INVOICE_NO,
        });
      });
      var params = Ext.encode({
        method: "SP_AW_DRAFT_SELECT_INVOICE_TNE",
        module: "aw",
        invoice: Ext.encode(list_invoice),
        vendor: MAIN_dtval.KODE_INTERNAL,
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          var vsumberdata = Ext.decode(val.vjson_sumberdata);
          var vinvoicedata = Ext.decode(val.vjson_invoice);
          var STGRIDsumberdata = new Ext.data.Store({
            data: vsumberdata,
          });
          var STGRIDinvoicedata = new Ext.data.Store({
            data: vinvoicedata,
          });
          GRIDsumberdata.reconfigure(STGRIDsumberdata);
          GRIDinvoicedata.reconfigure(STGRIDinvoicedata);
          popup.close();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  bttambah_dokumen_click: function () {
    try {
      var me = this;

      var griddokumen = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDinvoice_dokumen_draft]")[0];

      if (griddokumen.getStore().getDataSource().length < 1) {
        COMP.TipToast.toast("Error", "Pilih Invoice lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }

      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.dokumen_draft.popup_btadddokumen", {
        extend: "Ext.window.Window",
        alias: "widget.popup_btadddokumen",
        reference: "popup_btadddokumen",
        title: "Tambah Dokumen",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.5,
        height: mainpanel.getHeight() * 0.6,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_btadddokumen",
            emptyText: "No Matching Records",
            autoScroll: true,
            flex: 1,
            plugins: ["filterfield"],
            viewConfig: {
              enableTextSelection: true,
            },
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
                url: vconfig.service_api + "referensi_dokumen/referensi_dokumens",
                reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
                },
              },
              listeners: {
                beforeload: function (store, operation, eOpts) {
                  var params = [
                    { property: "KODE_DOKUMEN!=", value: "380" },
                    { property: "KODE_DOKUMEN!=", value: "740" },
                    { property: "KODE_DOKUMEN!=", value: "741" },
                  ];
                  operation.setParams({
                    keywhere: Ext.encode(params),
                  });
                },
              },
            },
            columns: [
              { header: "KODE", dataIndex: "KODE_DOKUMEN", sortable: true, width: 65, filter: { xtype: "textfield" } },
              { header: "TIPE", dataIndex: "TIPE_DOKUMEN", sortable: true, width: 65, filter: { xtype: "textfield" } },
              { header: "URAIAN", dataIndex: "URAIAN_DOKUMEN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: function (grid, rec) {
                try {
                  var griddokumen = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDinvoice_dokumen_draft]")[0];

                  var rec = {
                    KODE_JENIS_DOKUMEN: rec.data.KODE_DOKUMEN,
                    NOMOR_DOKUMEN: "XXXXX",
                    TANGGAL_DOKUMEN: moment(new Date()).format("YYYY-MM-DD"),
                    URAIAN_DOKUMEN: rec.data.URAIAN_DOKUMEN,
                  };
                  griddokumen.getStore().add(rec);
                  var popup = Ext.ComponentQuery.query("popup_btadddokumen")[0];
                  popup.close();
                } catch (ex) {
                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                }
              },
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_btadddokumen", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  CBO_BC_select: function (cmp, rec) {
    try {
      var tbpanel = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft tabpanel[pid=tabpanel_dokumendraft]")[0];

      if (rec.data.DEFCODE !== "23" || rec.data.DEFCODE !== "23") {
        tbpanel.items.getAt(1).setDisabled(true);
      } else {
        tbpanel.items.getAt(1).setDisabled(false);
      }
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsavedokumendraft_click: function () {
    try {
      var me = this;
      var popup = Ext.ComponentQuery.query("aw_dokumen_draft")[0];
      var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
      var dtval = FRM.getValues(false, false, false, true);
      if (dtval.KODE_INTERNAL === "") {
        COMP.TipToast.toast("Error", "Pilih Vendor/Supplier lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      var arrbc = ["40", "271"];
      if (arrbc.find((e) => e === dtval.CBO_BC)) {
        if (dtval.NOMOR_AJU === "") {
          COMP.TipToast.toast("Error", "Nomor Aju Wajib diisi", { cls: "danger", delay: 2000 });
          return false;
        }
        if (dtval.TANGGAL_AJU === null) {
          COMP.TipToast.toast("Error", "Tanggal Aju Wajib diisi", { cls: "danger", delay: 2000 });
          return false;
        }
        if (dtval.NOMOR_DAFTAR === "") {
          COMP.TipToast.toast("Error", "Nomor Daftar Wajib diisi", { cls: "danger", delay: 2000 });
          return false;
        }
        if (dtval.TANGGAL_DAFTAR === null) {
          COMP.TipToast.toast("Error", "Tanggal Aju Wajib diisi", { cls: "danger", delay: 2000 });
          return false;
        }
      } else {
        /*if (dtval.MASTER_AWB_NAMA_DOKUMEN === "") {
          COMP.TipToast.toast("Error", "Master AWB Wajib diisi", { cls: "danger", delay: 2000 });
          return false;
        }
        if (dtval.MASTER_AWB_TANGGAL_DOKUMEN === null) {
          COMP.TipToast.toast("Error", "Tanggal Master AWB Wajib diisi", { cls: "danger", delay: 2000 });
          return false;
        }
        */
      }
      /*
            var GRIDdokumen_draft_kontainer = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDdokumen_draft_kontainer]")[0];
            var vdraft_kontainer = [];
            GRIDdokumen_draft_kontainer.getStore()
              .getDataSource()
              .each(function (record, index, count) {
                vdraft_kontainer.push({
                  NOMOR_KONTAINER: record.data.NOMOR_KONTAINER,
                  KODE_UKURAN_KONTAINER: record.data.KODE_UKURAN_KONTAINER,
                  KODE_TIPE_KONTAINER: record.data.KODE_TIPE_KONTAINER,
                  KETERANGAN: record.data.KETERANGAN,
                });
              });
      
            var GRIDdokumen_draft_kemasan = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDdokumen_draft_kemasan]")[0];
            var vdraft_kemasan = [];
            GRIDdokumen_draft_kemasan.getStore()
              .getDataSource()
              .each(function (record, index, count) {
                vdraft_kemasan.push({
                  JUMLAH_KEMASAN: record.data.JUMLAH_KEMASAN,
                  KODE_JENIS_KEMASAN: record.data.KODE_JENIS_KEMASAN,
                  KETERANGAN: record.data.KETERANGAN,
                  MERK_KEMASAN: record.data.MERK_KEMASAN,
                });
              });
              */
      var griddokumen = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDinvoice_dokumen_draft]")[0];

      if (griddokumen.getStore().getDataSource().length < 1) {
        COMP.TipToast.toast("Error", "Pilih Invoice lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (griddokumen.getStore().getDataSource().find("KODE_JENIS_DOKUMEN", "380") === null) {
        COMP.TipToast.toast("Error", "Pilih Invoice lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      var vform = {
        MODULE_SOURCE: "AW",
        CBO_BC: dtval.CBO_BC,
        KODE_INTERNAL: dtval.KODE_INTERNAL,
        CBO_CARA_ANGKUT: dtval.CBO_CARA_ANGKUT,
        NAMA_PENGANGKUT: dtval.NAMA_PENGANGKUT,
        /*NOMOR_VOY_FLIGHT: dtval.NOMOR_VOY_FLIGHT,
        KODE_BENDERA: dtval.KODE_BENDERA,
        KODE_PEL_TRANSIT: dtval.KODE_PEL_TRANSIT,
        KODE_PEL_MUAT: dtval.KODE_PEL_MUAT,
        KODE_PEL_BONGKAR: dtval.KODE_PEL_BONGKAR,
        MASTER_AWB_NOMOR_DOKUMEN: dtval.MASTER_AWB_NOMOR_DOKUMEN,
        MASTER_AWB_NAMA_DOKUMEN: dtval.MASTER_AWB_NAMA_DOKUMEN,
        MASTER_AWB_TANGGAL_DOKUMEN: dtval.MASTER_AWB_TANGGAL_DOKUMEN === "" ? null : moment(dtval.MASTER_AWB_TANGGAL_DOKUMEN).format("YYYY-MM-DD"),
        HOST_AWB_NOMOR_DOKUMEN: dtval.HOST_AWB_NOMOR_DOKUMEN,
        HOST_AWB_NAMA_DOKUMEN: dtval.HOST_AWB_NAMA_DOKUMEN,
        HOST_AWB_TANGGAL_DOKUMEN: dtval.HOST_AWB_TANGGAL_DOKUMEN === "" ? null : moment(dtval.HOST_AWB_TANGGAL_DOKUMEN).format("YYYY-MM-DD"),
        NOMOR_BC11: dtval.NOMOR_BC11,
        TANGGAL_BC11: dtval.TANGGAL_BC11 === "" ? null : moment(dtval.TANGGAL_BC11).format("YYYY-MM-DD"),
        POS_BC11: dtval.POS_BC11,
        SUBPOS_BC11: dtval.SUBPOS_BC11,
        SUBSUBPOS_BC11: dtval.SUBSUBPOS_BC11,
        NOMOR_KONTRAK: dtval.NOMOR_KONTRAK,
        TANGGAL_KONTRAK: dtval.TANGGAL_KONTRAK,
        TANGGAL_HABIS_KONTRAK: dtval.TANGGAL_HABIS_KONTRAK,
        
        NOMOR_AJU: dtval.NOMOR_AJU,
        TANGGAL_AJU: dtval.TANGGAL_AJU,
        NOMOR_DAFTAR: dtval.NOMOR_DAFTAR,
        TANGGAL_DAFTAR: dtval.TANGGAL_DAFTAR,
        */
        VENDOR: dtval.VENDOR,
      };
      var vdokumen = [];
      var vnodokumen = 1;

      griddokumen
        .getStore()
        .getDataSource()
        .each(function (record, index, count) {
          vdokumen.push({
            KODE_JENIS_DOKUMEN: record.data.KODE_JENIS_DOKUMEN,
            NOMOR_DOKUMEN: record.data.NOMOR_DOKUMEN,
            TANGGAL_DOKUMEN: record.data.TANGGAL_DOKUMEN,
            SERI_DOKUMEN: vnodokumen,
          });
          vnodokumen++;
        });

      var params = Ext.encode({
        method: "proses_save_dokumen_draft",
        header: Ext.encode(vform),
        dokumen: Ext.encode(vdokumen),
        METHOD: 'draft_bicc',
        /*vdraft_kontainer: Ext.encode(vdraft_kontainer),
        vdraft_kemasan: Ext.encode(vdraft_kemasan),*/
        BCTYPE: dtval.CBO_BC,
      });

      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          popup.close();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  awFRMdokumen_draft_load: function (FRM) {
    try {
      FRM.getForm().reset();
      var GRIDsumberdata = FRM.query("grid[pid=GRIDsumberdata]")[0];
      GRIDsumberdata.getStore().removeAll();
      GRIDsumberdata.getStore().commitChanges();
      /*
      var GRIDdokumen_draft_kontainer = FRM.query("grid[pid=GRIDdokumen_draft_kontainer]")[0];
      GRIDdokumen_draft_kontainer.getStore().removeAll();
      GRIDdokumen_draft_kontainer.getStore().commitChanges();
   
      var GRIDdokumen_draft_kemasan = FRM.query("grid[pid=GRIDdokumen_draft_kemasan]")[0];
      GRIDdokumen_draft_kemasan.getStore().removeAll();
      GRIDdokumen_draft_kemasan.getStore().commitChanges();
      */
      //var GRIDkontainer = FRM.query("grid[pid=]");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btsimpan_draft_click: function (xgrid) {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("GRIDmst_wear_n_tear grid[pid=GRIDmst_wear_n_tear]")[0];
      var mainpanel = Ext.ComponentQuery.query("FRMmst_wear_n_tear")[0];
      var FRM = Ext.ComponentQuery.query("FRMmst_wear_n_tear form")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);

      if (MAIN_dtval.PART_NO === "") {
        COMP.TipToast.toast("Error", "Input Part No lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.PART_SAPNO === "") {
        COMP.TipToast.toast("Error", "Input Part SAP No lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.PART_ALIAS === "") {
        COMP.TipToast.toast("Error", "Input Part Alias lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.PART_NAME === "") {
        COMP.TipToast.toast("Error", "Input Part Name lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.PART_MIN_QTY < "1") {
        COMP.TipToast.toast("Error", "Input Part Min Qty lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.NOMOR_HS === "") {
        COMP.TipToast.toast("Error", "Input Nomor HS lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.PART_UOM === "") {
        COMP.TipToast.toast("Error", "Input Part UOM lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.PART_GROUP === "") {
        COMP.TipToast.toast("Error", "Input Part Group lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.PART_CATEGORY === "") {
        COMP.TipToast.toast("Error", "Input Part Category lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.BASE_PART === "") {
        COMP.TipToast.toast("Error", "Input Part Base lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.PART_TYPE === "") {
        COMP.TipToast.toast("Error", "Input Part Type lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.PART_ALIAS !== "") {
        Ext.MessageBox.confirm(
          "Konfirmasi",
          "Konfirmasi Simpan Data Update Spare Part",
          function (button) {
            if (button === "yes") {
              var params = Ext.encode({
                method: "update",
                module: "part",
                data: Ext.encode(MAIN_dtval),
              });
              var hasil = COMP.run.getservice(vconfig.service_api + "mst_wear_n_tear/mst_wear_n_tear", params, "POST", me.var_global.jwt);
              hasil.then(function (content) {
                var val = Ext.decode(content, true);
                if (val.success === "true") {
                  COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                  FRM.reset();

                  me.reload_sumberdata();
                  mainpanel.close();
                } else {
                  COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
                }
              }, this);
            }
          },
          this
        );
      }

    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  reload_sumberdata: function () {
    var me = this;
    var xGrid = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDinvoice_dokumen_draft]")[0];
    var FRM = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft")[0];
    var GRIDsumberdata = Ext.ComponentQuery.query("aw_dokumen_draft FRMdokumen_draft grid[pid=GRIDsumberdata]")[0];
    var MAIN_dtval = FRM.getValues(false, false, false, true);
    var xGrid_store = xGrid.getStore().getDataSource();
    var list_invoice = [];
    xGrid_store
      .each(function (record, index, count) {
        if (record.data.KODE_JENIS_DOKUMEN === '380') {
          list_invoice.push({
            INVOICE_NO: record.data.NOMOR_DOKUMEN,
          });
        }

      });

    console.log('called reload_sumberdata' + MAIN_dtval.KODE_INTERNAL);

    //recall my SP
    var params = Ext.encode({
      method: "SP_AW_DRAFT_SELECT_INVOICE_TNE",
      module: "aw",
      invoice: Ext.encode(list_invoice),
      vendor: MAIN_dtval.KODE_INTERNAL,
    });

    var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
    hasil.then(function (content) {
      var val = Ext.decode(content, true);
      if (val.success == "true") {
        COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
        var vsumberdata = Ext.decode(val.vjson_sumberdata);
        var STGRIDsumberdata = new Ext.data.Store({
          data: vsumberdata,
        });
        GRIDsumberdata.reconfigure(STGRIDsumberdata);
        GRIDsumberdata.getStore().load();
      } else {
        COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
      }
    }, this);

  }
});
