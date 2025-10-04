Ext.define("TDK.STOCK_OPNAME.sto_mat.Csto_mat", {
  extend: "Ext.app.ViewController",
  alias: "controller.Csto_mat",
  init: function (view) {
    this.control({
      "sto_mat button[pid=btnew]": { click: this.btnew_click },
      "sto_mat button[pid=btexbc]": { click: this.btexbc_click },
      "sto_mat grid[pid=GRIDsto_mat]": { itemdblclick: this.btdetail_rows_click },
      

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
      console.log("renderer controller " + this.alias);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  renderpage: function () {
    try {
      console.log("renderer controller");
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btnew_click: function (cmp) {
    try {
      var me = this;
      var MODULEmain = cmp.up("sto_mat");
      var popup = Ext.create("TDK.STOCK_OPNAME.sto_mat.FRMsto_mat_input", {});
      popup.MODULEmain = MODULEmain;

      var GRIDcutoff_item = popup.query("grid[pid=GRIDsto_mat_input]")[0];
      GRIDcutoff_item.getStore().FRMmain = popup;

      return popup.show();
      /*
      var MODULEmain = cmp.up("sto_mat");
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      COMP.run.getmodulepopup("FRMsto_mat_input", "TDK.STOCK_OPNAME.sto_mat.FRMsto_mat_input", mainpanel);
      */
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  GRIDsto_mat_load: function () {
    try {
      var me = this;
      var STGRIDnew = new Ext.data.Store({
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
          url: vconfig.service_api + "sto_mat/sto_mats",
          reader: {
            type: "json",
            rootProperty: "Rows",
            totalProperty: "TotalRows",
            successProperty: "success",
          },
          extraParams: {
            method: "read_data",
          },

        },
      });

      var GRID = Ext.ComponentQuery.query("sto_mat GRIDsto_mat grid[pid=GRIDsto_mat]")[0];
      GRID.reconfigure(STGRIDnew);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btnew_input_click: function (cmp) {
    try {
      var FRM = Ext.ComponentQuery.query("FRMsto_mat form")[0];
      FRM.getForm().reset();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btexbc_click : function() {
    try { 
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var popup = Ext.define("TDK.STOCK_OPNAME.sto_mat.popup_search", {
        extend: "Ext.window.Window",
        alias: "widget.popup_search",
        reference: "popup_search",
        title: "Pick Periode",
        modal: true,
        closeAction: "destroy",
        centered: true,
        autoScroll: true,
        width: mainpanel.getWidth() * 0.5,
        height: mainpanel.getHeight() * 0.3,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
        items: [
          {
            xtype: "grid",
            pid: "GRIDsto_periode_popup_search",
            emptyText: "No Matching Records",
            plugins: ["filterfield", { ptype: "cellediting", clicksToEdit: 1 }],
            flex: 1,
            height: 200,
            store: {
              autoLoad: true,
              autoSync: false,
              remoteSort: true,
              remoteFilter: true,
              pageSize: 5,
              proxy: {
                type: "ajax",
                disableCaching: false,
                noCache: false,
                headers: { Authorization: "Bearer " + me.var_global.jwt },
                actionMethods: { read: "POST" },
                url: vconfig.service_api + "sto_periode/sto_periodes",
                reader: {
                  type: "json",
                  rootProperty: "Rows",
                  totalProperty: "TotalRows",
                  successProperty: "success",
                },
                extraParams: {
                  method: "read_data",
                },
              },
            },
            columns: [
              { xtype: "rownumberer", width: 50 },
              { header: "TYPE", dataIndex: "STO_TYPE", align: "right", sortable: true, width: 120, filter: { xtype: "textfield" } },
              { header: "PERIODE", dataIndex: "STO_PERIODE", align: "right", sortable: true, width: 200, filter: { xtype: "textfield" } },
              { header: "START DATE", dataIndex: "STO_START_DATE", sortable: true, width: 150, filter: { xtype: "textfield" } },
              { header: "END DATE", dataIndex: "STO_END_DATE", sortable: true, width: 150, filter: { xtype: "textfield" } },
              { header: "POSTED", dataIndex: "IS_POSTED", sortable: true, width: 100, filter: { xtype: "textfield" } },
              { header: "STATUS", dataIndex: "IS_ACTIVE", sortable: true, width: 100, filter: { xtype: "textfield" } },
            ],
            listeners: {
              itemdblclick: function (grid, rec) {
                var params = Ext.encode({
                  method: "get_exbc_for_sto",
                  module: "RM",
                  STOCODE : rec.data.STO_PERIODE, 
                });
                var hasil = COMP.run.getservice(vconfig.service_api + "sto_mat/sto_mat", params, "POST", me.var_global.jwt);
                hasil.then(function (content) {
                  var val = Ext.decode(content, true);
                  if (val.success == "true") {
                    COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
                    me.btrefresh_click();
                  } 
                  else if (val.success == "warning") {
                    COMP.TipToast.toast("Success", val.message, { cls: "warning", delay: 2500 });
                    console.log(val.json_return);
                    popup.close();
                  }else {
                    COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
                  }
                }, this);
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

    }catch (ex) {
      COMP.TipToast.toast("Error", ex.message, {cls:"danger", delay: 2000});
    }
  },
  proses_exbc : function (cmp) { 
    try {
      var me = this;
      var params = Ext.encode({
        method: "get_exbc_from_sto",
        module: "RM",
      });
      var hasil = COMP.run.getservice(vconfig.service_api + "sto_mat/sto_mat", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Success", val.message, { cls: "success", delay: 2000 });
          me.btrefresh_click();
        } 
        else if (val.success == "warning") {
          COMP.TipToast.toast("Success", val.message, { cls: "warning", delay: 2500 });
          console.log(val.json_return);
          popup.close();
        }else {
          COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 2000 });
        }
      }, this);
    }catch (ex) { 
      COMP.TipToast.toast("Error", ex.message, {cls: "danger", delay:3000});
    }
  },
  btdetail_rows_click: function (xgrid, rowIndex) {
    try {
      xgrid.getSelectionModel().select(rowIndex);
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var GRID = Ext.ComponentQuery.query("sto_mat GRIDsto_mat grid[pid=GRIDsto_mat]")[0];
      var vdt = GRID.getSelectionModel().getSelection()[0].data;
      COMP.run.getmodulepopup("FRMsto_mat", "TDK.STOCK_OPNAME.sto_mat.FRMsto_mat", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});