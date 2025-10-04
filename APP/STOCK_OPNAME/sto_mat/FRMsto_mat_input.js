var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.STOCK_OPNAME.sto_mat.FRMsto_mat_input", {
    extend: "Ext.window.Window",
    alias: "widget.FRMsto_mat_input",
    reference: "FRMsto_mat_input",
    title: "Stock Opname WAREHOUSE",
    modal: true,
    centered: true,
    //y: -110,
    bodyPadding: "5 5 5 5",
    height: mainpanel.getHeight() * 0.6,
    width: mainpanel.getWidth() * 0.8,
    layout: { type: "vbox", pack: "start", align: "stretch" },
    bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
    items: [
        {
            xtype: "form",
            frame: false,
            border: false,
            flex: 0.6,
            layout: { type: "vbox", pack: "start", align: "stretch" },
            fieldDefaults: {
              labelAlign: "left",
              labelWidth: 110,
              margin: "0 10 5 0",
              fieldCls: "fieldinput",
            },
            items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  bodyPadding: "5 0 0 0",
                  items: [
                    {
                      xtype: "fieldset",
                      flex: 1,
                      title: "Periode Information",
                      layout: "hbox",
                      margin: "5 5 5 5",
                      items: [
                        {
                          xtype: "container",
                          layout: "vbox",
                          margin: "5 0 0 0",
                          items: [
                            // Part Numbers Section
                            {xtype: "numberfield", name: "id", value: 0, hidden: true},
                           
                            {
                              xtype: "container",
                              layout: "hbox",
                              margin: "0 0 5 0",
                              items: [
                                {
                                  xtype: "numberfield",
                                  name: "id",
                                  value: 0,
                                  hidden: true
                                },
                                {
                                  xtype: "textfield",
                                  name: "STO_START_DATE",
                                  value: "",
                                  hidden: true
                                },
                                {
                                  xtype: "textfield",
                                  name: "STO_END_DATE",
                                  value: "",
                                  hidden: true
                                },
                                {
                                  xtype: "container",
                                  layout: "hbox",
                                  margin: "0 0 5 0",
                                  items: [
                                    {
                                      xtype: "combobox",
                                      name: "period",
                                      fieldLabel: "Periode",
                                      width: 350,
                                      displayField: "STO_PERIODE",
                                      valueField: "STO_PERIODE",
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
                                        fields: ["STO_PERIODE", "STO_START_DATE", "STO_END_DATE"],
                                        proxy: {
                                          type: "ajax",
                                          disableCaching: false,
                                          noCache: false,
                                          headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                                          actionMethods: { read: "POST" },
                                          url: vconfig.service_api + "sto_mat/sto_mats",
                                          extraParams: {
                                            method: "read_aw_trn_sto_periode"
                                          },
                                          reader: {
                                            type: "json",
                                            rootProperty: "Rows",
                                            totalProperty: "TotalRows",
                                            successProperty: "success"
                                          }
                                        }
                                      },
                                      listeners: {
                                        select: function (combo, record) {
                                          var form = combo.up("form");
                                          var STO_START_DATE = form.query("textfield[name=STO_START_DATE]")[0];
                                          var STO_END_DATE = form.query("textfield[name=STO_END_DATE]")[0];
                                          STO_START_DATE.setValue(record.get("STO_START_DATE"));
                                          STO_END_DATE.setValue(record.get("STO_END_DATE"));
                                        }
                                      }
                                    }
                                  ]
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                { xtype: "tbspacer", height: 5 },
                {
                    xtype: "grid",
                    pid: "GRIDsto_mat_input",
                    emptyText: "No Matching Records",
                    autoScroll: true,
                    flex: 1,
                    plugins: ["filterfield"],
                    viewConfig: {
                      enableTextSelection: true,
                      columnLines: true,
                    },
                    store: {
                      autoLoad: true,
                      remoteSort: true,
                      remoteFilter: true,
                      pageSize: 15,
                      fields: [
                        { name: "STO_PERIODE", type: "string" },
                        { name: "STO_DATE", type: "string" },
                      ],
                      proxy: {
                        type: "ajax",
                        disableCaching: false,
                        noCache: false,
                        headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                        actionMethods: { read: "POST" },
                        url: vconfig.service_api + "sto_mat/sto_mats",
                        extraParams: {
                          method: "read_aw_trn_sto_rm",
                        },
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
                            //var FRMmain = mainpanel ; 
                            var FRMmain = store.FRMmain ? store.FRMmain : "";
                            var FRM = FRMmain.query("form")[0];
                            var dtval = FRM.getValues(false, false, false, true);
                            operation.setParams({
                              method: "read_aw_trn_sto_rm",
                              vdata: Ext.encode(dtval),
                            });
                          } catch (ex) {
                            COMP.TipToast.toast("Error", ex.message, {
                              cls: "danger",
                              delay: 2000,
                            });
                          }
                        },
                      },
                    },
                    columns: {
                      defaults: {
                        sortable: true,
                        filter: { xtype: "textfield", fieldCls: null },
                      },
                      items: [
                        { xtype: "rownumberer", width: 50, filter: false, sortable: false },
                        { header: "STATUS", dataIndex: "IS_POSTED", width: 80 },
                        { header: "RM CODE", dataIndex: "RM_CODE", width: 150 },
                        { header: "RM NAME", dataIndex: "RM_NAME", width: 150 },
                        { header: "STO QTY", dataIndex: "STO_QTY", width: 150 },
                        { header: "UOM", dataIndex: "UOM", width: 150 },
                        { header: "CONVERTION", dataIndex: "RECEIVING_CONVERTION", width: 150 },
                        { header: "LOCATION", dataIndex: "LOCATION", width: 150 },
                        {
                          header: "CREATED",
                          dataIndex: "CREATE_USER",
                          width: 150,
                        },
                        {
                          header: "DATE",
                          dataIndex: "CREATE_DATE",
                          width: 120,
                          renderer: function (value) {
                            var text = value === null || value === "" ? null : moment(value).format("YYYY-MM-DD");
                            return text;
                          },
                        },
                        { header: "UPDATED", dataIndex: "UPDATE_USER", width: 150 },
                        {
                          header: "DATE",
                          dataIndex: "UPDATE_DATE",
                          width: 120,
                          /*renderer: function (value) {
                            var text = value === null || value === "" ? null : moment(value).format("YYYY-MM-DD");
                            return text;
                          },*/
                        },
                      ],
                    },
                    bbar: {
                      xtype: "pagingtoolbar",
                      displayInfo: true,
                      displayMsg: "Displaying topics {0} - {1} of {2}",
                      emptyMsg: "No topics to display",
                    },
                    dockedItems: [
                      {
                        xtype: "toolbar",
                        height: 40,
                        dock: "top",
                        items: [
                          "->",
                          {
                            xtype: "fileuploadfield",
                            pid: "btuploaddata",
                            emptyText: "Pilih File ",
                            fieldLabel: "Lokasi File Upload",
                            name: "file_sto",
                            id: "file_sto",
                            buttonText: "Browse...",
                            accept: [".xlsx", ".xls"],
                            margin: "5 5 5 5",
                            fieldCls: "fieldinput",
                            flex: 1,
                            listeners: {
                              change: function (field, value, e, t, cmp) {
                                try {
                                  var FRMmain = field.up("window");
                                  //console.log(FRMmain);
                                  var GRID = FRMmain.query("grid[pid=GRIDsto_mat_input]")[0];
                                  var FRM = FRMmain.query("form")[0];
                                  var fieldUpdateChecker = FRM.getForm().findField("id").getValue();
          
                                  var fileExtension = value.split(".").pop().toLowerCase();
                                  var allowedExtensions = ["xlsx", "xls", "csv"];
                                  if (Ext.Array.contains(allowedExtensions, fileExtension)) {
                                    var file = field.getEl().down("input[type=file]").dom.files[0];
                                    var hasil = COMP.run.getxlsxtojson(file);
                                    hasil.then(function (content) {
                                      console.log("proses data ");
                                      var vdt = Ext.decode(content, true);
                                      console.log(vdt);
                                      
                                      var nstore = Ext.create("Ext.data.Store", {
                                        fields: [],
                                        data: vdt,
                                      });
          
                                      if (fieldUpdateChecker && fieldUpdateChecker !== 0) {
                                        var updateGrid = GRID.getStore();
                                        updateGrid.suspendEvents();
          
                                        nstore.each(function (newRecord) {
                                          var existingRecord = updateGrid.findRecord("RM_CODE", newRecord.get("RM_CODE"), 0, false, true, true);
                                          var newData = newRecord.getData();
          
                                          if (existingRecord) {
                                            for (var key in newData) {
                                              if (newData.hasOwnProperty(key) && newData[key] !== "" && newData[key] !== null) {
                                                existingRecord.set(key, newData[key]);
                                              }
                                            }
                                            existingRecord.set("isDuplicate", true);
                                          } else {
                                            newData.isDuplicate = true;
                                            updateGrid.insert(0, newData);
                                          }
                                        });
          
                                        updateGrid.resumeEvents();
                                        GRID.getView().refresh();
                                        GRID.reconfigure(nstore);
                                      } else {
                                        GRID.reconfigure(nstore);
                                        console.log(nstore);
                                        
                                      }
                                    }, this);
                                  } else {
                                    COMP.TipToast.toast("Error", "File tidak sesuai..", { cls: "danger", delay: 2000 });
                                  }
                                } catch (ex) {
                                  COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                                }
                              },
                            },
                          },
                          { xtype: "tbspacer", width: 10 },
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
            { xtype: "tbspacer", width: 5 },
            {
              xtype: "button",
              text: "Save",
              pid: "btsimpan_draft",
              icon: vconfig.getstyle + "icon/save.ico",
              tooltip: "Save STO WAREHOUSE ",
              cls: "fontblack-button",
              handler: function (btn) {
                var me = btn.up("window");
                me.handler_btsave_data(btn);
              },
            },
          ],
        },
      ],
      handler_btsave_data: function (btn) {
        try {
          var PAGEthis =  btn.up("window");
          var MODULEmain = PAGEthis.MODULEmain;
          var GRIDsto_mat = MODULEmain.query("grid[pid=GRIDsto_mat]")[0];
          var GRIDsto_mat_input = PAGEthis.query("grid[pid=GRIDsto_mat_input]")[0];
          var field = PAGEthis.query("fileuploadfield[name=file_sto]")[0];

          var FRM = PAGEthis.query("form")[0];
          var dtval = FRM.getValues(false, false, false, true);

          // Validation
          if (Ext.isEmpty(dtval.period)) {
            COMP.TipToast.toast("Error", "Mohon pilih periode dahulu", { cls: "danger", delay: 2000 });
            return false;
          }
          if (GRIDsto_mat_input.getStore().getDataSource().length < 1) {
            COMP.TipToast.toast("Error", "Data Upload tidak ada, periksa kembali", { cls: "danger", delay: 2000 });
            return false;
          }
    
          var vitem = GRIDsto_mat_input.getStore()
            .getDataSource()
            .items.map((record) => {
              let data = record.getData();
              delete data.id;
              delete data.isDuplicate;
    
              return data;
            });
    
          // end Validation
    
          dtval.STO_START_DATE = dtval.STO_START_DATE ? moment(dtval.STO_START_DATE).format("YYYY-MM-DD") : null;
          dtval.STO_END_DATE = dtval.STO_END_DATE ? moment(dtval.STO_END_DATE).format("YYYY-MM-DD") : null;

          //var form = btn.up('form').getForm();
         // var fileField = FRM('file_sto').field.getEl().down("input[type=file]").dom.files[0];
          //var myFile =btn.up('form').down('file_sto').el.down('input[type=file]').dom.files[0];
          // var file = Ext.getCmp('file_sto').getEl().down("input[type=file]").dom.files[0];
          // var reader = new FileReader();
          Ext.MessageBox.confirm(
            "Confirmation",
            "Confirm Saving Data",
            function (button) {
              if (button === "yes") {
                var params = Ext.encode({
                  method: "uploadfile",
                  //file: reader.readAsArrayBuffer(file),
                  
                  //vheader: Ext.encode(dtval),
                  //vitem: Ext.encode(vitem),
                  data: Ext.encode(dtval),
                  item: Ext.encode(vitem),
                  VUSERNAME: Ext.decode(localStorage.getItem("ST_NJC_PROFILE"))[0].USER_NAME,
                  ID_COMPANY: Ext.decode(localStorage.getItem("ST_NJC_PROFILE"))[0].ID_COMPANY,
                });
               // console.log (field); 
                var hasil_upload = COMP.run.uploadfile(vconfig.service_api + "sto_mat/uploadfile", params, field, localStorage.getItem("ST_NJC_JWT"));
                hasil_upload.then(function (content) {
                  var val = Ext.decode(content, true);
                  if (val.success === "true") {
                    console.log(val);
                    GRIDsto_mat_input.getStore().load();
                    COMP.TipToast.toast("success", val.message, { cls: "success", delay: 3000 });
                    
                    PAGEthis.close();
                  } else {
                    COMP.TipToast.toast("Error", val.message, { cls: "danger", delay: 3000 });
                  }
                });
                /*
                var hasil = COMP.run.getservice(vconfig.service_api + "sto_mat/sto_mat", params, "POST", localStorage.getItem("ST_NJC_JWT"));
                hasil.then(function (content) {
                  var val = Ext.decode(content, true);
                  COMP.TipToast.toast("Info", val.message, { cls: "info", delay: 2000 });
                  PAGEthis.close();
                  GRIDsto_mat.getStore().load();
                }, this);
                */
              }
            },
            this
          );
        } catch (ex) {
          COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
        }
      },
      listeners: {
        //afterrender: "FRMcutoff_sto_fg_load",
      },    
});