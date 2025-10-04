Ext.define("TDK.MASTERS.mst_fg_inj.Cmst_fg_inj", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cmst_fg_inj",
  init: function (view) {
    this.control({
      "mst_fg_inj button[pid=btnew]": { click: this.btnew_click },
      "mst_fg_inj button[pid=btsync_wms]": { click: this.btsync_click },
      "FRMmst_fg_inj button[pid=btnew_input]": { click: this.btnew_input_click },
      "FRMmst_fg_inj button[pid=btsimpan_draft]": { click: this.btsimpan_draft_click },
      "FRMmst_fg_inj button[pid=bthapus_draft]": { click: this.bthapus_draft_click },
      "FRMmst_fg_inj button[pid=btsearch]": { click: this.btsearch_click },
      "FRMmst_fg_inj button[pid=btsearchitem]": { click: this.btsearchitem_click },
      "mst_fg_inj grid[pid=GRIDmst_fg_inj]": { itemdblclick: this.GRIDmst_fg_inj_itemdblclick },
      "mst_fg_inj button[pid=btrefresh_main]": {click: this.btrefresh_main_click},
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
  formatAmount: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  formatqty: function (value) {
    var text = Ext.util.Format.number(value, "0,000.00/i");
    return text;
  },
  formatDate: function (value) {
    var text = (moment(value).format("YYYY-MM-DD"));
    return text;
  },
  renderpage: function () {
    try {
      console.log("renderer controller");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btrefresh_main_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var GRID = Ext.ComponentQuery.query("mst_fg_inj grid[pid=GRIDmst_fg_inj]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  GRIDmst_fg_inj_load: function () {
    try {
      var me = this;
      var STGRIDnew = new Ext.data.Store({
        autoLoad: true,
        remoteSort: true,
        remoteFilter: true,
        pageSize: 25,
        proxy: {
          type: "ajax",
          disableCaching: false,
          noCache: false,
          headers: { Authorization: "Bearer " + me.var_global.jwt },
          actionMethods: { read: "POST" },
          url: vconfig.service_api + "mst_fg_inj/mst_fg_injs",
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
      });

      var GRID = Ext.ComponentQuery.query("mst_fg_inj GRIDmst_fg_inj grid[pid=GRIDmst_fg_inj]")[0];
      GRID.reconfigure(STGRIDnew);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  GRIDmst_fg_inj_itemdblclick: function (cmp, rec) {
    try {
      var me = this;
      var vdt = rec.data;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var load_edit = COMP.run.getmodulepopup("FRMmst_fg_inj", "TDK.MASTERS.mst_fg_inj.FRMmst_fg_inj", mainpanel);
      if (load_edit) {
        var FRM = Ext.ComponentQuery.query("FRMmst_fg_inj form")[0];
        me.edit_header(FRM, vdt);
      }
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btdetail_rows_click: function (xgrid, rowIndex) {
    try {
      var me = this;
      var vdt = xgrid.getStore().getAt(rowIndex).data;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var load_edit = COMP.run.getmodulepopup("FRMmst_fg_inj", "TDK.MASTERS.mst_fg_inj.FRMmst_fg_inj", mainpanel);
      if (load_edit) {
        var FRM = Ext.ComponentQuery.query("FRMmst_fg_inj form")[0];
        me.edit_header(FRM, vdt);
      }
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  edit_header: function (FRM, vdt) {
    try {
      var me = this;
      var params = Ext.encode({
        method: "edit",
        data: vdt,
      });
      var GRID = Ext.ComponentQuery.query("FRMmst_fg_inj grid[pid=GRIDFRMmst_fg_inj_detail]")[0];

      var hasil = COMP.run.getservice(vconfig.service_api + "mst_fg_inj/mst_fg_inj", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Info", val.message, { cls: "info", delay: 2000 });
          var vdtload = val.data;
          FRM.getForm().reset();
          FRM.getForm().setValues(vdtload);
          var GRIDstore = Ext.create("Ext.data.Store", {
            data: val.items,
          });
          GRID.reconfigure(GRIDstore);
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btnew_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      COMP.run.getmodulepopup("FRMmst_fg_inj", "TDK.MASTERS.mst_fg_inj.FRMmst_fg_inj", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btnew_input_click: function (cmp) {
    try {
      var FRM = Ext.ComponentQuery.query("FRMmst_fg_inj form")[0];
      FRM.getForm().reset();

      var field = FRM.getForm().findField('CODEING');
      field.setReadOnly(false);
      field = FRM.getForm().findField('STOCKNM');
      field.setReadOnly(false);
      field = FRM.getForm().findField('CODEING3');
      field.setReadOnly(false);
      field = FRM.getForm().findField('KIND');
      field.setReadOnly(false);
      field = FRM.getForm().findField('CODE_AW');
      field.setReadOnly(false);
      field = FRM.getForm().findField('ORIGINAL_KIND');
      field.setReadOnly(false);
      field = FRM.getForm().findField('COLOR');
      field.setReadOnly(false);
      field = FRM.getForm().findField('WSIZE');
      field.setReadOnly(false);
      field = FRM.getForm().findField('MPQ');
      field.setReadOnly(false);
      field = FRM.getForm().findField('ID');
      field.setValue(null);

    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearch_click: function (btn) {
    try {
      return this.popup_search(btn);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  popup_search(btn) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      var popup = Ext.define("TDK.MASTERS.mst_fg_inj._aw.popup_search", {
        extend: "Ext.window.Window",
        alias: "widget.popup_search",
        reference: "popup_search",
        title: "Search",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: btn.popupwidth,
        height: mainpanel.getHeight() * 0.6,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDmst_fg_inj_popup_search",
            emptyText: "No Matching Records",
            plugins: ["filterfield", { ptype: "cellediting", clicksToEdit: 1 }],
            flex: 1,
            height: 200,
            store: me.storename(btn.module),
            columns: me.getcolumn(btn.module),
            listeners: {
              itemdblclick: function (dv, record, item, index, e) {
                me.setfield_input(btn.tofield, record);
              },
            },
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Displaying topics {0} - {1} of {2}",
              emptyMsg: "No topics to display",
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_search", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  storename: function (modulename) {
    var me = this;
    return {
      autoLoad: true,
      autoSync: false,
      remoteSort: true,
      remoteFilter: true,
      pageSize: 12,
      proxy: {
        type: "ajax",
        disableCaching: false,
        noCache: false,
        headers: { Authorization: "Bearer " + me.var_global.jwt },
        actionMethods: { read: "POST" },
        url: vconfig.service_api + modulename + "/" + modulename + "s",
        reader: {
          type: "json",
          rootProperty: "Rows",
          totalProperty: "TotalRows",
          successProperty: "success",
        },
      },
    };
  },
  getcolumn: function (modulename) {
    try {
      var ncol = [];
      switch (modulename) {
        case "mst_fg_assyno":
          ncol.push(
            { header: "ASSY CODE", dataIndex: "ASSY_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "ASSY NO", dataIndex: "ASSY_NO", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "ASSY NAME", dataIndex: "ASSY_NAME", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "CARLINE", dataIndex: "CARLINE", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "FAMILY CODE", dataIndex: "FAMILY_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "DESTINATION CODE", dataIndex: "DESTINATION_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } },
          );
          break;
        case "module_nomorhs":
          ncol.push(
            { header: "NOMOR HS", dataIndex: "NOMOR_HS", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF BM", dataIndex: "TARIF_BM", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF CUKAI", dataIndex: "TARIF_CUKAI", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF PPH", dataIndex: "TARIF_PPH", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF PPN", dataIndex: "TARIF_PPN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "TARIF PPNBM", dataIndex: "TARIF_PPNBM", sortable: true, flex: 1, filter: { xtype: "textfield" } }
          );
          break;
        default:
          break;
      }
      return ncol;
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  setfield_input: function (tofield, rec) {
    try {
      var popup = Ext.ComponentQuery.query("popup_search")[0];
      Ext.iterate(tofield, function (key, value) {
        var nfield = Ext.ComponentQuery.query("field[name=" + key + "]")[0];
        nfield.setValue(rec.data[value]);
      });
      popup.close();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsearchitem_click: function (btn) {
    try {
      return this.popup_searchitem(btn);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  popup_searchitem(btn) {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      var popup = Ext.define("TDK.MASTERS.mst_fg_inj.popup_searchitem", {
        extend: "Ext.window.Window",
        alias: "widget.popup_searchitem",
        reference: "popup_searchitem",
        title: "Search",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: btn.popupwidth,
        height: mainpanel.getHeight() * 0.6,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDmst_fg_inj_popup_searchitem",
            emptyText: "No Matching Records",
            plugins: ["filterfield", { ptype: "cellediting", clicksToEdit: 1 }],
            flex: 1,
            height: 200,
            store: me.storenameitem(btn.module),
            columns: me.getcolumnitem(btn.module),
            selType: "checkboxmodel",
            simpleSelect: true,
            listeners: {
              itemdblclick: function (dv, record, item, index, e) {
                me.setfield_inputitem(btn.tofield, record);
              },
            },
            tbar: {
              xtype: "button",
              text: "Select Part Item",
              pid: "btselectitem",
              handler: "btselectitem_click",
              icon: vconfig.getstyle + "icon/checked.png",
              tooltip: "select Part Item/Material",
            },
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Displaying topics {0} - {1} of {2}",
              emptyMsg: "No topics to display",
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_searchitem", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  storenameitem: function (modulename) {
    var me = this;
    return {
      autoLoad: true,
      autoSync: false,
      remoteSort: false,
      remoteFilter: false,
      pageSize: 12,
      proxy: {
        type: "ajax",
        disableCaching: false,
        noCache: false,
        headers: { Authorization: "Bearer " + me.var_global.jwt },
        actionMethods: { read: "POST" },
        url: vconfig.service_api + modulename + "/" + modulename + "s",
        extraParams: {
          method: "read_in",
        },
        reader: {
          type: "json",
          rootProperty: "Rows",
          totalProperty: "TotalRows",
          successProperty: "success",
        },
      },
    };
  },
  getcolumnitem: function (modulename) {
    try {
      var ncol = [];
      switch (modulename) {
        case "mst_item":
          ncol.push(
            { header: "PART NO", dataIndex: "PART_NO", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "PART NAME", dataIndex: "PART_NAME", sortable: true, flex: 1, filter: { xtype: "textfield" } },
          );
          break;
        default:
          break;
      }
      return ncol;
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  setfield_inputitem: function (tofield, rec) {
    try {
      var popup = Ext.ComponentQuery.query("popup_searchitem")[0];
      Ext.iterate(tofield, function (key, value) {
        var nfield = Ext.ComponentQuery.query("field[name=" + key + "]")[0];
        nfield.setValue(rec.data[value]);
      });
      popup.close();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btselectitem_click: function (tofield, rec) {
    try {
      var popup = Ext.ComponentQuery.query("popup_searchitem")[0];
      var GRIDpopupitem = Ext.ComponentQuery.query("popup_searchitem grid[pid=GRIDmst_fg_inj_popup_searchitem]")[0];
      var GRID = Ext.ComponentQuery.query("mst_fg_inj FRMmst_fg_inj grid[pid=GRIDFRMmst_fg_inj_part]")[0];

      if (GRIDpopupitem.getSelectionModel().getSelection().length <= 0) {
        COMP.TipToast.toast("Error", "Part belum dipilih", { cls: "danger", delay: 2000 });
        return false;
      }
      var STgrid = GRID.getStore();
      Ext.each(GRIDpopupitem.getSelectionModel().getSelection(), function (item) {
        var dtselect = item.data;
        STgrid.add({
          PART_NO: dtselect.PART_NO,
          PART_NAME: dtselect.PART_NAME,
          PART_UOM: "",
          PART_QTY: 1,
          CONVERTION: 1,
        });
      });
      STgrid.commitChanges();

      /*var GRIDitem = Ext.ComponentQuery.query("mst_fg_bom popup_searchitem GRIDmst_fg_inj_popup_searchitem grid")[0];
      var GRIDdata = Ext.ComponentQuery.query("mst_fg_bom FRMmst_fg_inj grid")[0];
      var GRIDselect = [];
      var me = this;
      var xcheck = "0";

      var selectitem = GRIDpopupitem.getSelectionModel().getSelection();
      Ext.each(selectitem, function (item) {
        GRIDpopupitem.push(item.data.PART_NO);
      })

      var STdata = GRIDdata.getStore();
      STdata.add({
        PART_NO : item.data.PART_NO
      });*/

      popup.close();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsync_click: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("GRIDmst_fg_inj grid[pid=GRIDmst_fg_inj]")[0];
      var params = Ext.encode({
        //method: "update",
        method: "SP_AW_MST_FG_INJECTION",
        module: "SYNC_WMS",
        mode: 'SYNC_WMS',
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "mst_fg_inj/mst_fg_inj", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success === "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
          FRM.reset();
          mainpanel.close();
          GRID.getStore().load();
          me.btrefresh_main_click();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
        }
      });
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  bthapus_draft_click: function (grid, rowIndex, colIndex) {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("GRIDmst_fg_inj grid[pid=GRIDmst_fg_inj]")[0];
      var mainpanel = Ext.ComponentQuery.query("FRMmst_fg_inj")[0];
      var FRM = Ext.ComponentQuery.query("FRMmst_fg_inj form")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);
      if (MAIN_dtval.ID === "") {
        COMP.TipToast.toast("Error", "Data Yang ingin dihapus Tidak ada", { cls: "danger", delay: 2000 });
        return false;
      }
      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Hapus Data Finish Good",
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "delete",
              module: "fg",
              data: Ext.encode(MAIN_dtval.ID),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "mst_fg_inj/mst_fg_inj", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success === "true") {
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                FRM.reset();
                mainpanel.close();
                GRID.getStore().load();
              } else {
                COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
              }
            }, this);
          }
        },
        this
      );
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsimpan_draft_click: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("GRIDmst_fg_inj grid[pid=GRIDmst_fg_inj]")[0];
      var mainpanel = Ext.ComponentQuery.query("FRMmst_fg_inj")[0];
      var FRM = Ext.ComponentQuery.query("FRMmst_fg_inj form")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);
      if (MAIN_dtval.CODEING === "") {
        COMP.TipToast.toast("Warning", "Input Part No lebih dulu", { cls: "warning", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.MPQ < "1") {
        COMP.TipToast.toast("Warning", "Input Qty lebih dulu", { cls: "warning", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.NOMOR_HS === "") {
        COMP.TipToast.toast("Warning", "Input Nomor HS lebih dulu", { cls: "warning", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.ID !== "" || MAIN_dtval.ID !== null) {
        Ext.MessageBox.confirm(
          "Konfirmasi",
          "Konfirmasi Simpan Data Update Finish Good",
          function (button) {
            if (button === "yes") {
              var params = Ext.encode({
                //method: "update",
                method: "SP_AW_MST_FG_INJECTION",
                module: "fg",
                mode: 'PROSES',
                data: Ext.encode(MAIN_dtval),
              });
              var hasil = COMP.run.getservice(vconfig.service_api + "mst_fg_inj/mst_fg_inj", params, "POST", me.var_global.jwt);
              hasil.then(function (content) {
                var val = Ext.decode(content, true);
                if (val.success === "true") {
                  COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                  FRM.reset();
                  mainpanel.close();
                  GRID.getStore().load();
                } else {
                  COMP.TipToast.toast("Warning", val.message, { cls: "warning", delay: 3000 });
                }
              }, this);
            }
          },
          this
        );
      }
      /*else {
        Ext.MessageBox.confirm(
          "Konfirmasi",
          "Konfirmasi Simpan Data Input Finish Good",
          function (button) {
            if (button === "yes") {
              var params = Ext.encode({
                method: "create",
                module: "fg",
                data: Ext.encode(MAIN_dtval),
              });
              var hasil = COMP.run.getservice(vconfig.service_api + "mst_fg_inj/mst_fg_inj", params, "POST", me.var_global.jwt);
              hasil.then(function (content) {
                var val = Ext.decode(content, true);
                if (val.success === "true") {
                  COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                  FRM.reset();
                  mainpanel.close();
                  GRID.getStore().load();
                } else {
                  COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
                }
              }, this);
            }
          },
          this
        );
      }*/
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  exportTo: function (btn) {
    try {
      Ext.MessageBox.show({
        msg: "Processing...",
        progressText: "process...",
        width: 300,
        wait: true,
      });
      var cfg = Ext.merge(
        {
          title: "Master FG",
          fileName: "Master FG." + (btn.cfg.ext || btn.cfg.type),
          includeGroups: true,
          includeSummary: true,
        },
        btn.cfg
      );
      var GRID = Ext.ComponentQuery.query("mst_fg_inj GRIDmst_fg_inj grid[pid=GRIDmst_fg_inj]")[0];
      GRID.saveDocumentAs(cfg).then(function () {
        Ext.MessageBox.hide();
      });
    } catch (ex) {
      TDK.plugin.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
