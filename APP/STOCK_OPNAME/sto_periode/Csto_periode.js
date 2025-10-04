Ext.define("TDK.STOCK_OPNAME.sto_periode.Csto_periode", {
  extend: "Ext.app.ViewController",
  alias: "controller.Csto_periode",
  init: function (view) {
    this.control({
      "sto_periode button[pid=btnew]": { click: this.btnew_click },
      "sto_periode grid[pid=GRIDsto_periode]": { itemdblclick: this.detail_rows_click },
      "FRMsto_periode button[pid=btsimpan_draft]": { click: this.btsimpan_draft_click },
      "FRMsto_periode button[pid=btnew_input]": { click: this.btnew_input_click },

      "FRMsto_periode button[pid=btsearch]": { click: this.btsearch_click },
      //"sto_periode grid[pid=GRIDsto_periode]": { itemdblclick: this.GRIDsto_periode_itemdblclick },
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
  btnew_click: function () {
    try {
      var me = this;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];

      COMP.run.getmodulepopup("FRMsto_periode", "TDK.STOCK_OPNAME.sto_periode.FRMsto_periode", mainpanel);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  GRIDsto_periode_load: function () {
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
      });

      var GRID = Ext.ComponentQuery.query("sto_periode GRIDsto_periode grid[pid=GRIDsto_periode]")[0];
      GRID.reconfigure(STGRIDnew);
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },

  btnew_input_click: function (cmp) {
    try {
      var FRM = Ext.ComponentQuery.query("FRMsto_periode form")[0];
      FRM.getForm().reset();
    } catch (ex) {
      COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
  btsimpan_draft_click: function () {
    try {
      var me = this;
      var GRID = Ext.ComponentQuery.query("GRIDsto_periode grid[pid=GRIDsto_periode]")[0];
      var mainpanel = Ext.ComponentQuery.query("FRMsto_periode")[0];
      var FRM = Ext.ComponentQuery.query("FRMsto_periode form")[0];
      var MAIN_dtval = FRM.getValues(false, false, false, true);
      if (MAIN_dtval.STO_PERIODE === "") {
        COMP.TipToast.toast("Error", "Input KODE PERIODE lebih dulu", { cls: "danger", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.STO_TYPE == null) {
        COMP.TipToast.toast("Error", "SILAHKAN PILIH TIPE PERIODE", { cls: "danger", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.STO_START_DATE == null) {
        COMP.TipToast.toast("Error", "SILAHKAN Input START DATE", { cls: "danger", delay: 2000 });
        return false;
      }
      if (MAIN_dtval.STO_END_DATE == null) {
        COMP.TipToast.toast("Error", "SILAHKAN Input END DATE ", { cls: "danger", delay: 2000 });
        return false;
      }
      MAIN_dtval.STO_START_DATE = moment(MAIN_dtval.STO_START_DATE).format("YYYY-MM-DD");
      MAIN_dtval.STO_END_DATE = moment(MAIN_dtval.STO_END_DATE).format("YYYY-MM-DD");
      MAIN_dtval.STO_DATE = moment(MAIN_dtval.STO_END_DATE).format("YYYY-MM-DD");

      Ext.MessageBox.confirm(
        "Konfirmasi",
        "Konfirmasi Simpan Data Periode",
        function (button) {
          if (button === "yes") {
            var params = Ext.encode({
              //method: "update",
              module: "sto",
              method: 'save',
              data: Ext.encode(MAIN_dtval),
            });
            var hasil = COMP.run.getservice(vconfig.service_api + "sto_periode/sto_periode", params, "POST", me.var_global.jwt);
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
  detail_rows_click: function (cmp, rec) {
    try {
      var me = this;
      
      var vdt = rec.data;
      var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
      var load_edit = COMP.run.getmodulepopup("FRMsto_periode", "TDK.STOCK_OPNAME.sto_periode.FRMsto_periode", mainpanel);
      //console.log(vdt);
      if (load_edit) {
        var FRM = Ext.ComponentQuery.query("FRMsto_periode form")[0];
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
      //var GRID = Ext.ComponentQuery.query("FRMsto_periode grid[pid=GRIDsto_periode]")[0];

      var hasil = COMP.run.getservice(vconfig.service_api + "sto_periode/sto_periode", params, "POST", me.var_global.jwt);
      hasil.then(function (content) {
        var val = Ext.decode(content, true);
        if (val.success == "true") {
          COMP.TipToast.toast("Info", val.message, { cls: "info", delay: 2000 });
          var vdtload = val.data;
          var status = val.data['IS_POSTED'] ; 
          val.data['openMode'] = 'edit' ; 
          //console.log(vdtload);
          //console.log(status);
          if (status == 'POSTED') {
            Ext.getCmp("btsimpan_draft").setDisabled(true);
            Ext.getCmp("bthapus_draft").setDisabled(true);
            Ext.getCmp("btset_posting").setDisabled(true);
            Ext.getCmp("sto_periode_field").setReadOnly(true);  
            Ext.getCmp("container-input-sto").setStyle('background','yellow');
          }else {
            Ext.getCmp("btsimpan_draft").setDisabled(false);
            Ext.getCmp("bthapus_draft").setDisabled(false);
            Ext.getCmp("btset_posting").setDisabled(false);
            Ext.getCmp("sto_periode_field").setReadOnly(false);
          }
          FRM.getForm().reset();
          FRM.getForm().setValues(vdtload);
          
         /* var GRIDstore = Ext.create("Ext.data.Store", {
            data: val.items,
          });
          GRID.reconfigure(GRIDstore);
          */
        }
      }, this);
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

      var popup = Ext.define("TDK.STOCK_OPNAME.sto_periode.popup_search", {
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
            pid: "GRIDsto_periode_popup_search",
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
      pageSize: 25,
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
        case "module_stotype":
          ncol.push({ header: "STO TPYE", dataIndex: "MODE_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } });
          ncol.push({ header: "DESCRIPTION", dataIndex: "MODE_NAME", sortable: true, flex: 1, filter: { xtype: "textfield" } });
          break;
        case "module_parttype":
          ncol.push({ header: "TYPE PART", dataIndex: "MODE_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } });
          break;
        case "module_partcategory":
          ncol.push({ header: "CATEGORY PART", dataIndex: "MODE_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } });
          break;
        case "module_partgroup":
          ncol.push({ header: "GROUP PART", dataIndex: "MODE_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } });
          break;
        case "module_partuom":
          ncol.push({ header: "UOM PART", dataIndex: "MODE_CODE", sortable: true, flex: 1, filter: { xtype: "textfield" } });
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
          title: "PERIODE STO",
          fileName: "PERIODE_STO." + (btn.cfg.ext || btn.cfg.type),
          includeGroups: true,
          includeSummary: true,
        },
        btn.cfg
      );
      var GRID = Ext.ComponentQuery.query("sto_periode GRIDsto_periode grid[pid=GRIDsto_periode]")[0];
      GRID.saveDocumentAs(cfg).then(function () {
        Ext.MessageBox.hide();
      });
    } catch (ex) {
      TDK.plugin.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
    }
  },
});