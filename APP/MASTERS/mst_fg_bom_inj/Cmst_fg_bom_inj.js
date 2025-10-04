Ext.define("TDK.MASTERS.mst_fg_bom_inj.Cmst_fg_bom_inj", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cmst_fg_bom_inj",
  init: function (view) {
    this.control({
      "mst_fg_bom_inj button[pid=btnew]": { click: this.btnew_click },
      "FRMmst_fg_bom_inj button[pid=btnew_input]": { click: this.btnew_input_click },
      "FRMmst_fg_bom_inj button[pid=btsimpan_draft]": { click: this.btsimpan_draft_click },
      "FRMmst_fg_bom_inj button[pid=bthapus_draft]": { click: this.bthapus_draft_click },
      "FRMmst_fg_bom_inj button[pid=btsearch]": { click: this.btsearch_click },
      "FRMmst_fg_bom_inj button[pid=btsearchitem]": { click: this.btsearchitem_click },
      "mst_fg_bom_inj grid[pid=GRIDmst_fg_bom_inj]": { itemdblclick: this.GRIDmst_fg_bom_inj_itemdblclick },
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
  GRIDmst_fg_bom_inj_load: function () {
    try {
      var me = this;
      var STGRIDnew = new Ext.data.Store({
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
          url: vconfig.service_api + "mst_fg_bom_inj/mst_fg_bom_injs",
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

      var GRID = Ext.ComponentQuery.query("mst_fg_bom_inj GRIDmst_fg_bom_inj grid[pid=GRIDmst_fg_bom_inj]")[0];
      GRID.reconfigure(STGRIDnew);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  GRIDmst_fg_bom_inj_itemdblclick: function (cmp, rec) {
    try {
      var me = this;
      var vdt = rec.data;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var load_edit = COMP.run.getmodulepopup("FRMmst_fg_bom_inj", "TDK.MASTERS.mst_fg_bom_inj.FRMmst_fg_bom_inj", mainpanel);
      if (load_edit) {
        var FRM = Ext.ComponentQuery.query("FRMmst_fg_bom_inj form")[0];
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
      var load_edit = COMP.run.getmodulepopup("FRMmst_fg_bom_inj", "TDK.MASTERS.mst_fg_bom_inj.FRMmst_fg_bom_inj", mainpanel);
      if (load_edit) {
        var FRM = Ext.ComponentQuery.query("FRMmst_fg_bom_inj form")[0];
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
      var GRID = Ext.ComponentQuery.query("FRMmst_fg_bom_inj grid[pid=GRIDFRMmst_fg_bom_inj_part]")[0];

      var hasil = COMP.run.getservice(vconfig.service_api + "mst_fg_bom_inj/mst_fg_bom_inj", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Info", val.message, { cls: "info", delay: 2000 });
          var vdtload = val.data;
          FRM.getForm().reset();
          FRM.getForm().setValues(vdtload);
          console.log(val.items);
          var GRIDstore = Ext.create("Ext.data.Store", {
            data: val.items,
          });
          GRID.reconfigure(GRIDstore);
          console.log(val.items);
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

      COMP.run.getmodulepopup("FRMmst_fg_bom_inj", "TDK.MASTERS.mst_fg_bom_inj.FRMmst_fg_bom_inj", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btnew_input_click: function (cmp) {
    try {
      var FRM = Ext.ComponentQuery.query("FRMmst_fg_bom_inj form")[0];
      FRM.getForm().reset();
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

      var popup = Ext.define("TDK.MASTERS.mst_fg_bom_inj._aw.popup_search", {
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
            pid: "GRIDmst_fg_bom_inj_popup_search",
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
        case "mst_fg_aw":
          ncol.push(
            { header: "ARTICLE CODE", dataIndex: "CODEING", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "FG NAME", dataIndex: "STOCKNM", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "KINDSIZE", dataIndex: "ORIGINAL_KIND", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "KIND", dataIndex: "CODEING3", sortable: true, flex: 1, filter: { xtype: "textfield" } },
            { header: "YAZAKI P/N", dataIndex: "CODE_AW", sortable: true, flex: 1, filter: { xtype: "textfield" } },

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

      var popup = Ext.define("TDK.MASTERS.mst_fg_bom_inj..popup_searchitem", {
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
            pid: "GRIDmst_fg_bom_inj_popup_searchitem",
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
      var GRIDpopupitem = Ext.ComponentQuery.query("popup_searchitem grid[pid=GRIDmst_fg_bom_inj_popup_searchitem]")[0];
      var GRID = Ext.ComponentQuery.query("mst_fg_bom_inj FRMmst_fg_bom_inj grid[pid=GRIDFRMmst_fg_bom_inj_part]")[0];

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

      /*var GRIDitem = Ext.ComponentQuery.query("mst_fg_bom popup_searchitem GRIDmst_fg_bom_inj_popup_searchitem grid")[0];
      var GRIDdata = Ext.ComponentQuery.query("mst_fg_bom FRMmst_fg_bom_inj grid")[0];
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
  bthapus_draft_click: function (grid, rowIndex, colIndex) {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("GRIDmst_fg_bom_inj grid[pid=GRIDmst_fg_bom_inj]")[0];
      var mainpanel = Ext.ComponentQuery.query("FRMmst_fg_bom_inj")[0];
      var FRM = Ext.ComponentQuery.query("FRMmst_fg_bom_inj form")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);
      if (MAIN_dtval.ID === "") {
        COMP.TipToast.toast("Error", "Data Yang ingin dihapus Tidak ada", { cls: "danger", delay: 2000 });
        return false;
      }
      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Hapus Data BOM",
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              method: "delete",
              module: "bom",
              data: Ext.encode(MAIN_dtval.ID),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "mst_fg_bom_inj/mst_fg_bom_inj", params, "POST", me.var_global.jwt);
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
      var GRID = Ext.ComponentQuery.query("GRIDmst_fg_bom_inj grid[pid=GRIDmst_fg_bom_inj]")[0];
      var mainpanel = Ext.ComponentQuery.query("FRMmst_fg_bom_inj")[0];
      var FRM = Ext.ComponentQuery.query("FRMmst_fg_bom_inj form")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);
      if (MAIN_dtval.PART_NO === "") {
        COMP.TipToast.toast("Error", "Input Part No lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.QTY < "1") {
        COMP.TipToast.toast("Error", "Input Qty lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      else if (MAIN_dtval.ID !== "") {
        Ext.MessageBox.confirm(
          "Konfirmasi",
          "Konfirmasi Simpan Data Update BOM",
          function (button) {
            if (button === "yes") {
              var params = Ext.encode({
                method: "update",
                module: "bom",
                data: Ext.encode(MAIN_dtval),
              });
              var hasil = COMP.run.getservice(vconfig.service_api + "mst_fg_bom_inj/mst_fg_bom_inj", params, "POST", me.var_global.jwt);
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
      }
      else {
        Ext.MessageBox.confirm(
          "Konfirmasi",
          "Konfirmasi Simpan Data Input BOM",
          function (button) {
            if (button === "yes") {
              var params = Ext.encode({
                method: "create",
                module: "bom",
                data: Ext.encode(MAIN_dtval),
              });
              var hasil = COMP.run.getservice(vconfig.service_api + "mst_fg_bom_inj/mst_fg_bom_inj", params, "POST", me.var_global.jwt);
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
      }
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
          title: "Master BOM FG",
          fileName: "Master BOM FG." + (btn.cfg.ext || btn.cfg.type),
          includeGroups: true,
          includeSummary: true,
        },
        btn.cfg
      );
      var GRID = Ext.ComponentQuery.query("mst_fg_bom_inj GRIDmst_fg_bom_inj grid[pid=GRIDmst_fg_bom_inj]")[0];
      GRID.saveDocumentAs(cfg).then(function () {
        Ext.MessageBox.hide();
      });
    } catch (ex) {
      TDK.plugin.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
