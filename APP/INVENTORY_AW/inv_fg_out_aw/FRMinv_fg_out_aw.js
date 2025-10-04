var mainpanel = Ext.ComponentQuery.query("mainpage")[0];
Ext.define("TDK.INVENTORY_AW.inv_fg_out_aw.FRMinv_fg_out_aw", {
  extend: "Ext.window.Window",
  alias: "widget.FRMinv_fg_out_aw",
  reference: "FRMinv_fg_out_aw",
  title: "FinishGood Out",
  modal: true,
  closeAction: "destroy",
  centered: true, 
  controller: "Cinv_fg_out_aw",
  //y: -110,
  width: mainpanel.getWidth() * 0.9,
  height: mainpanel.getHeight() * 0.8,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  bodyStyle: "background:#FFFFFF;background-color:#FFFFFF",
  bodyBorder: false,
  flex: 1,
  fieldDefaults: {
    labelAlign: "left",
    labelWidth: 90,
    margin: "10 10 5 10",
  },
  items: [
    {
        xtype : "form", 
        layout: { type: "hbox", pack: "start", align: "stretch" },
        margin: "10 10 5 10",
        items: [
            
            { xtype: "tbspacer", height: 10 },
            {
                xtype:"container",
                flex:1 ,
                layout: { type: "hbox", pack: "start", align: "stretch" },
                items: [
                    {
                        xtype: "fieldset",
                        title: "Dokumen Info",
                        flex : 1, 
                        items: [
                            {
                                xtype: "container",
                                layout: "hbox",
                                items: [
                                  { xtype: "textfield", labelWidth: 150, width: 300, fieldLabel: "Nomor & Tanggal Surat Jalan ", name: "no_surat_jalan", fieldCls: "fieldinput", },
                                  { xtype: "datefield", width: 120, name: "tanggal_surat_jalan" },
                                ],
                              },
                              { xtype: "tbspacer", width : 10 },
                              {
                                  xtype: "container",
                                  layout: "hbox",
                                  items: [
                                    { xtype: "textfield", labelWidth: 150, width: 300, fieldLabel: "Nomor & Tanggal Faktur ", name: "no_faktur",},
                                    { xtype: "datefield", width: 120, name: "tanggal_faktur", },
                                  ],
                                },
                        ],
                    },

                    {
                        xtype: "fieldset",
                        title: "Source Data",
                        flex : 1, 
                        items: [
                            {
                                xtype: "container",
                                layout: "hbox",
                                items: [
                                  { xtype: "textfield", labelWidth: 150, width: 350, fieldLabel: "Nomor Invoice ", name: "no_sa", fieldCls: "fieldinput", },
                                  { xtype: "datefield", width: 120, name: "tgl_sa", readonly:"true" },
                                  {
                                    xtype: "button",
                                    pid: "btsearch_sa",
                                    vdata: {
                                      modulename: "sa",
                                      title: "Pilih SA",
                                      handler : "btsearch_sa_click",
                                      popupwidth: 0.8,
                                      popupheight: 0.7,
                                    },
                                    
                                    icon: vconfig.getstyle + "icon/search.ico",
                                    tooltip: "search",
                                  },
                                ],
                              },
                              { xtype: "tbspacer", width: 10 },
                              {
                                  xtype: "container",
                                  layout: "hbox",
                                  items: [
                                    { xtype: "textfield", labelWidth: 150, width: 350, fieldLabel: "Nomor Dokumen ", name: "no_bc", readonly:"true" ,},
                                    { xtype: "datefield", width: 120, name: "tgl_bc", readonly:"true"  },
                                    /*{
                                        xtype: "button",
                                        pid: "btsearch_bc",
                                        vdata: {
                                          modulename: "bc",
                                          title: "Pilih Dokumen",
                                          popupwidth: 0.8,
                                          popupheight: 0.7,
                                        },
                                        icon: vconfig.getstyle + "icon/search.ico",
                                        tooltip: "search",
                                      },*/
                                  ],
                                },
                        ],
                    },
                ],
            }, 
        ],
    },
    
    { xtype: "tbspacer", height: 10 },
    {
        xtype : "container",
        flex: 1 ,
        layout: { type: "vbox", pack: "start", align: "stretch" },
        items :[
            {
                xtype: "grid",
                pid: "GRIDfgout_aw",
                emptyText: "No Matching Records",
                autoScroll: true,
                flex: 1,
                plugins: ["filterfield"],
                features: [
                  {
                    ftype: "summary",
                    dock: "bottom",
                  },
                ],
                viewConfig: {
                  enableTextSelection: true,
                },
                store: {
                  autoLoad: false,
                  remoteSort: false,
                  remoteFilter: false,
                  pageSize: 20,
                  fields: [
                    { name: "ARTICLE_CODE", type: "string" },
                    { name: "CUST_PART_CODE", type: "string" },
                    { name: "CUST_NAME", type: "string" },
                    { name: "INVOICE_NO", type: "string" },
                    { name: "INVOICE_DATE", type: "string" },
                    { name: "TOTAL_COIL", type: "float" },
                    { name: "TOTAL_AMOUNT", type: "float" },
                    { name: "TOTAL_AMOUNT_IDR", type: "float" },
                    { name: "NDPBM", type: "float" },
                  ],
                  proxy: {
                    type: "ajax",
                    disableCaching: false,
                    noCache: false,
                    headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                    actionMethods: { read: "POST" },
                    url: vconfig.service_api + "inv_fg_out_aw/inv_fg_out_aws",
                    extraParams: {
                      method: "get_delivery",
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
                        var sa_no = Ext.ComponentQuery.query("FRMinv_fg_out_aw textfield[name=no_sa]")[0];
                        var bc_no = Ext.ComponentQuery.query("FRMinv_fg_out_aw textfield[name=no_bc]")[0];
                        operation.setParams({
                          SA_NO: sa_no.getValue(),
                          BC_NO: bc_no.getValue(),
                          module: "list",
                        });
                        //console.log(sa_no.getValue()+ ' - ' + bc_no.getValue());
                      } catch (ex) {
                        COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                      }
                    },
                  },
                },
                columns: [
                  { xtype: "rownumberer", width: 50 },
                  { header: "CUSTOMER", dataIndex: "CUST_NAME", sortable: true, width: 100, filter: { xtype: "textfield" } },        
                  { header: "INVOICE NO", dataIndex: "INVOICE_NO", sortable: true, width: 150, filter: { xtype: "textfield" } },        
                  { header: "INVOICE DATE", dataIndex: "INVOICE_DATE", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatDate", },
                  { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 120, filter: { xtype: "textfield" } },
                  { header: "CUST PART CODE", dataIndex: "CUST_PART_CODE", sortable: true, width: 120, filter: { xtype: "textfield" } },
                  { header: "TOTAL COIL", dataIndex: "COIL", sortable: true, width: 100, filter: { xtype: "textfield" }, renderer: "formatAmount",
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                  }, },
                  { header: "AMOUNT", dataIndex: "TOTAL_AMOUNT", renderer: "formatAmount", align: "right", sortable: true, width: 120 ,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                  },},
                  { header: "AMOUNT (IDR)", dataIndex: "TOTAL_AMOUNT_IDR", renderer: "formatAmount", align: "right", sortable: true, width: 150 ,
                  summaryType: "sum",
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                  },},
                  { header: "KURS", dataIndex: "NDPBM", sortable: true, width: 100, renderer: "formatAmount", },
                ],
                bbar: {
                  xtype: "pagingtoolbar",
                  displayInfo: true,
                  displayMsg: "Displaying topics {0} - {1} of {2}",
                  emptyMsg: "No topics to display",
                },
              },
        ],
    }
    
  ],
  dockedItems: [
    {
      xtype: "toolbar",
      dock: "top",
      items: [
        //
        "-",

        "-",
        { xtype: "button", pid: "btrefresh", icon: vconfig.getstyle + "icon/update.ico", tooltip: "Refresh Data" },
        "-",
        {
          xtype: "button",
          text: "Proses Data",
          pid: "btproses_fgout_aw",
          icon: vconfig.getstyle + "icon/two%20displays.ico",
          tooltip: "Approve FG Out",
          handler: "btproses_fgout_aw_click",
        },
      ],
      // other options....
    },
  ],
});
