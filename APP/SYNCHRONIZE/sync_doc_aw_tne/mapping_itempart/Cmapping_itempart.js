Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.mapping_itempart.Cmapping_itempart", {
  extend: "Ext.app.ViewController",
  alias: "controller.Cmapping_itempart",
  init: function (view) {
    this.control({
      "aw_mapping_itempart button[pid=btautomapping]": { click: this.btautomapping_click },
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
    var text = Ext.util.Format.number(value, "0,000.0000/i");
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
  btrefresh_click: function () {
    try {
      var GRID = Ext.ComponentQuery.query("sync_doc_aw_tne GRIDsync_doc_aw_tne grid[pid=GRIDsync_doc_aw_tne]")[0];
      GRID.getStore().load();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btpilihpart_mapping: function (grid, rowIndex) {
    try {
      grid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var vdt = grid.getSelectionModel().getSelection()[0].data;
      var popup = Ext.define("TDK.SYNCHRONIZE.sync_doc_aw_tne.mapping_itempart.popup_selectpart", {
        extend: "Ext.window.Window",
        alias: "widget.popup_selectpart",
        reference: "popup_selectpart",
        title: "Mapping Manual Item/Part Material " + vdt.PART_CODE,
        modal: true,
        closeAction: "destroy",
        centered: true,
        width: mainpanel.getWidth() * 0.8,
        height: mainpanel.getHeight() * 0.7,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDpopup_selectpart_aw",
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
                url: vconfig.service_api + "mst_wear_n_tear/mst_wear_n_tears",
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
            },
            columns: [
              { xtype: "rownumberer", width: 40 },
              { header: "ITEM CODE", dataIndex: "PART_NO", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "ARTICLE CODE", dataIndex: "PART_ALIAS", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "BC CODE", dataIndex: "PART_SAPNO", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "ITEM NAME ", dataIndex: "BASE_PART", sortable: true, width: 200, filter: { xtype: "textfield" } },
              { header: "MODEL n MAKER", dataIndex: "PART_NAME", sortable: true, width: 220, filter: { xtype: "textfield" } },
              { header: "DESCRIPTION", dataIndex: "PART_DESCRIPTION", sortable: true, width: 300, filter: { xtype: "textfield" } },
              { header: "UOM", dataIndex: "PART_UOM", sortable: true, width: 65, filter: { xtype: "textfield" } },
              { header: "GROUP", dataIndex: "PART_GROUP", sortable: true, width: 70, filter: { xtype: "textfield" } },
              { header: "CATEGORY", dataIndex: "PART_CATEGORY", sortable: true, width: 200, filter: { xtype: "textfield" } },

            ],
            bbar: {
              xtype: "pagingtoolbar",
              displayInfo: true,
              displayMsg: "Total Data {2}",
              emptyMsg: "No topics to display",
            },
            listeners: {
              itemdblclick: "select_manual_itempart",
            },
          },
        ],
      });
      COMP.run.getmodulepopup("popup_search", popup, this.getView());
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  select_manual_itempart: function (cmp, rec) {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("aw_mapping_itempart FRMmapping_itempart grid[pid=GRIDmappingdata_itempart]")[0];
      var popup = Ext.ComponentQuery.query("popup_selectpart")[0];
      var vdt = GRID.getSelectionModel().getSelection()[0].data;
      var params = Ext.encode({
        method: "sync_manualmapping_itempart",
        module: "aw",
        PART_CODE: vdt.PART_CODE,
        PART_NO: rec.data.PART_NO,
      });

      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Manual Item/Part Material",
        function (button) {
          if (button === "yes") {
            var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
            hasil.then(function (content) {
              var val = Ext.decode(content, true);
              if (val.success === "true") {
                COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 3000 });
                popup.close();
                me.btrefresh_click();
                GRID.getStore().load();
              } else {
                COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
                me.btrefresh_click();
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
  btautomapping_click: function () {
    try {
      console.log("clicked automapping");
      var me = this;
      var params = Ext.encode({
        method: "sync_automapping_itempart",
        module: "aw",
      });
      var GRID = Ext.ComponentQuery.query("aw_mapping_itempart FRMmapping_itempart grid[pid=GRIDmappingdata_itempart]")[0];
      var hasil = COMP.run.getservice(vconfig.service_api + "sync_doc_aw_tne/sync_doc_aw_tne", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          GRID.getStore().load();
          me.btrefresh_click();
        } else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
          me.btrefresh_click();
        }
      }, this);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});
