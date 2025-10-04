Ext.define("TDK.SYNCHRONIZE.sync_doc_out_aw.dokumen_draft.FRMdokumen_draft_out", {
  extend: "Ext.form.Panel",
  alias: "widget.FRMdokumen_draft_out",
  reference: "FRMdokumen_draft_out",
  frame: false,
  border: true,
  layout: { type: "vbox", pack: "start", align: "stretch" },
  requires: [],
  fieldDefaults: {
    labelAlign: "left",
    labelWidth: 90,
    margin: "0 10 5 0",
  },
  items: [
    {
      xtype: "tabpanel",
      pid: "tabpanel_dokumendraft",
      flex: 1,
      tabPosition: "left",
      tabRotation: 0,
      defaults: {
        bodyPadding: 5,
        scrollable: true,
        border: false,
      },
      items: [
        {
          title: "Header Dokumen",
          layout: { type: "vbox", pack: "start", align: "stretch" },

          items: [
            {
              xtype: "container",
              layout: { type: "hbox", pack: "start", align: "stretch" },
              items: [
                {
                  xtype: "fieldset",
                  title: "Dokumen Info",
                  width: 580,
                  height: 250,
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        {
                          xtype: "combobox",
                          name: "CBO_BC",
                          fieldLabel: "Dokumen BC",
                          labelWidth: 150,
                          width: 250,
                          displayField: "DEFNAME",
                          valueField: "DEFCODE",
                          fieldCls: "fieldinput",
                          allowBlank: false,
                          queryMode: "local",
                          forceSelection: true,
                          typeAhead: true,
                          minChars: 0,
                          anyMatch: true,
                          value: "23",
                          store: new Ext.data.Store({
                            data: [
                              { DEFCODE: "27", DEFNAME: "27" },
                              { DEFCODE: "25", DEFNAME: "25" },
                              { DEFCODE: "30", DEFNAME: "30" },
                              { DEFCODE: "27", DEFNAME: "27 NC" },
                              { DEFCODE: "41", DEFNAME: "41" },
                            ],
                            fields: ["DEFCODE", "DEFNAME"],
                          }),
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 250, fieldLabel: "Customer/Consignee", name: "CUST_CODE", fieldCls: "fieldinput", readOnly: true },
                        { xtype: "textfield", width: 60, name: "GUEST_CODE", fieldCls: "fieldinput", readOnly: true, },
                        { xtype: "textfield", width: 190, name: "CUST_NAME", fieldCls: "fieldinput", readOnly: true },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          vdata: {
                            modulename: "customer",
                            title: "Pilih Supplier",
                            popupwidth: 0.8,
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
                      items: [{ xtype: "textarea", labelWidth: 150, width: 520, labelAlign: "right", fieldLabel: "Alamat", name: "ALAMAT", fieldCls: "fieldlock", readOnly: true }],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 180, labelAlign: "right", fieldLabel: "Negara", name: "KODE_NEGARA", fieldCls: "fieldlock", readOnly: true },
                        { xtype: "displayfield", labelWidth: 10, width: 200, name: "NAMA_NEGARA" },
                      ],
                    },
                  ],
                },
                { xtype: "tbspacer", width: 10 },
                {
                  xtype: "fieldset",
                  title: "Invoice Info",
                  flex: 1,
                  height: 260,
                  layout: { type: "vbox", pack: "start", align: "stretch" },
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDinvoice_dokumen_draft",
                      emptyText: "No Matching Records",
                      autoScroll: true,
                      flex: 1,
                      plugins: ["filterfield", { ptype: "cellediting", clicksToEdit: 1 }],
                      viewConfig: {
                        enableTextSelection: true,
                      },
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        { header: "KODE", dataIndex: "KODE_JENIS_DOKUMEN", sortable: true, width: 50, filter: { xtype: "textfield" } },
                        {
                          header: "NOMOR",
                          dataIndex: "NOMOR_DOKUMEN",
                          sortable: true,
                          width: 150,
                          filter: { xtype: "textfield" },
                          editor: {
                            xtype: "textfield",
                            allowBlank: false,
                          },
                        },
                        {
                          header: "TGL",
                          dataIndex: "TANGGAL_DOKUMEN",
                          sortable: true,
                          width: 90,
                          filter: { xtype: "textfield" },
                          editor: {
                            xtype: "datefield",
                            allowBlank: false,
                            format: "Y-m-d",
                          },
                          renderer: function (val) {
                            return moment(val).format("YYYY-MM-DD");
                          },
                        },
                        { header: "URAIAN", dataIndex: "URAIAN_DOKUMEN", sortable: true, flex: 1, filter: { xtype: "textfield" } },
                        { header: "BICC_DRAFT", dataIndex: "NO_KED", sortable: true, flex: 1, filter: { xtype: "textfield" } },
                        {
                          xtype: "actioncolumn",
                          width: 25,
                          menuDisabled: true,
                          sortable: false,
                          items: [
                            {
                              icon: vconfig.getstyle + "icon/delete.ico",
                              handler: function (grid, rowIndex, colIndex) {
                                grid.getSelectionModel().select(rowIndex);
                                var vdt = grid.getSelectionModel().getSelection()[0].data;
                                if (vdt.KODE_JENIS_DOKUMEN !== "380") {
                                  grid.getStore().removeAt(rowIndex);
                                }
                              },
                            },
                          ],
                        },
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
                        { xtype: "button", pid: "btsearch_invoice", text: "Pilih Invoice", icon: vconfig.getstyle + "icon/search.ico", tooltip: "Pilih Invoice" },
                        "->",
                        { xtype: "button", pid: "bttambah_dokumen", text: "Tambah Dokumen", icon: vconfig.getstyle + "icon/add.png", tooltip: "Tambah Dokumen" },
                      ],
                    },
                  ],
                },
              ],
            },
            { xtype: "tbspacer", height: 5 },
          ],
        },

        {
          title: "BL dokumen",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          hidden: true,
          items: [
            {
              xtype: "container",
              layout: "hbox",
              flex: 1,
              items: [
                {
                  xtype: "fieldset",
                  title: "PENGANGKUTAN",
                  layout: "vbox",
                  flex: 1,
                  height: 200,
                  bodyPadding: "5 0 0 0",
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        {
                          xtype: "combobox",
                          name: "CBO_CARA_ANGKUT",
                          fieldLabel: "10. Cara Pengangkutan: ",
                          labelWidth: 150,
                          width: 280,
                          displayField: "DEFNAME",
                          valueField: "DEFCODE",
                          fieldCls: "fieldinput",
                          allowBlank: false,
                          queryMode: "local",
                          forceSelection: true,
                          typeAhead: true,
                          minChars: 0,
                          anyMatch: true,
                          value: "23",
                          store: new Ext.data.Store({
                            data: [
                              { DEFCODE: "1", DEFNAME: "1. LAUT" },
                              { DEFCODE: "2", DEFNAME: "2. KERETA API" },
                              { DEFCODE: "3", DEFNAME: "3. DARAT" },
                              { DEFCODE: "4", DEFNAME: "4. UDARA" },
                              { DEFCODE: "5", DEFNAME: "5. POS" },
                              { DEFCODE: "6", DEFNAME: "6. MULTI MODA" },
                              { DEFCODE: "7", DEFNAME: "7. INSTALASI" },
                              { DEFCODE: "8", DEFNAME: "8. PERAIRAN" },
                              { DEFCODE: "9", DEFNAME: "9. LAINNYA" },
                            ],
                            fields: ["DEFCODE", "DEFNAME"],
                          }),
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "vbox",
                      margin: "5 0 0 0",
                      items: [
                        {
                          xtype: "textfield",
                          labelWidth: 150,
                          width: 420,
                          fieldLabel: "11. Nama Sarana Pengangkut",
                          name: "NAMA_PENGANGKUT",
                          fieldCls: "fieldinput",
                          readOnly: false,
                          emptyText: "Manual",
                        },
                        {
                          xtype: "container",
                          layout: "hbox",
                          items: [
                            {
                              xtype: "textfield",
                              labelWidth: 150,
                              width: 250,
                              labelAlign: "right",
                              fieldLabel: "Voy/Flight",
                              name: "NOMOR_VOY_FLIGHT",
                              fieldCls: "fieldinput",
                              readOnly: false,
                              emptyText: "Manual",
                            },
                            { xtype: "textfield", labelWidth: 35, width: 70, labelAlign: "right", fieldLabel: "Negara", name: "KODE_BENDERA", fieldCls: "fieldinput", readOnly: true },
                            { xtype: "textfield", labelWidth: 20, width: 120, name: "KODE_BENDERANAME", fieldCls: "fieldinput", readOnly: true },
                            {
                              xtype: "button",
                              pid: "btsearch",
                              module: "negara",
                              vdata: {
                                popupwidth: 0.3,
                                popupheight: 0.6,
                                modulename: "referensi_negara",
                              },
                              icon: vconfig.getstyle + "icon/search.ico",
                              tooltip: "search",
                            },
                          ],
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      margin: "5 0 0 0",
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 220, fieldLabel: "12. Pelabuhan Muat", name: "KODE_PEL_MUAT", fieldCls: "fieldinput", readOnly: true },
                        { xtype: "textfield", width: 200, name: "KODE_PEL_MUATNAME", fieldCls: "fieldinput", readOnly: true },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          vdata: {
                            popupwidth: 0.3,
                            popupheight: 0.6,
                            modulename: "pelabuhan_muat",
                          },
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "search",
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      margin: "5 0 0 0",
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 220, fieldLabel: "13. Pelabuhan Transit", name: "KODE_PEL_TRANSIT", fieldCls: "fieldinput", readOnly: true },
                        { xtype: "textfield", width: 200, name: "KODE_PEL_TRANSITNAME", fieldCls: "fieldinput", readOnly: true },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          vdata: {
                            popupwidth: 0.3,
                            popupheight: 0.6,
                            modulename: "pelabuhan_transit",
                          },
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "search",
                        },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      margin: "5 0 0 0",
                      items: [
                        { xtype: "textfield", labelWidth: 150, width: 220, fieldLabel: "14. Pelabuhan Bongkar", name: "KODE_PEL_BONGKAR", fieldCls: "fieldinput", readOnly: true },
                        { xtype: "textfield", width: 200, name: "KODE_PEL_BONGKARNAME", fieldCls: "fieldinput", readOnly: true },
                        {
                          xtype: "button",
                          pid: "btsearch",
                          vdata: {
                            popupwidth: 0.3,
                            popupheight: 0.6,
                            modulename: "pelabuhan_bongkar",
                          },
                          icon: vconfig.getstyle + "icon/search.ico",
                          tooltip: "search",
                        },
                      ],
                    },
                  ],
                },
                { xtype: "container", width: 5 },
                {
                  xtype: "fieldset",
                  title: "BL AWB",
                  layout: "vbox",
                  flex: 1,
                  height: 200,
                  items: [
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 340, fieldLabel: "19. Master BL / AWB", name: "MASTER_AWB_NAMA_DOKUMEN", fieldCls: "fieldinput", readOnly: false },
                        { xtype: "textfield", width: 60, name: "MASTER_AWB_NOMOR_DOKUMEN", fieldCls: "fieldinput", readOnly: true, emptyText: "Manual", value: "740", maskRe: /[0-9.]/ },
                        { xtype: "datefield", width: 100, name: "MASTER_AWB_TANGGAL_DOKUMEN", fieldCls: "fieldinput", format: "Y-m-d", readOnly: false },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 340, fieldLabel: "20. Host BL / AWB", name: "HOST_AWB_NAMA_DOKUMEN", fieldCls: "fieldinput", readOnly: false },
                        { xtype: "textfield", width: 60, name: "HOST_AWB_NOMOR_DOKUMEN", fieldCls: "fieldinput", readOnly: true, emptyText: "Manual", value: "741", maskRe: /[0-9.]/ },
                        { xtype: "datefield", width: 100, name: "HOST_AWB_TANGGAL_DOKUMEN", fieldCls: "fieldinput", format: "Y-m-d", readOnly: false },
                      ],
                    },
                    {
                      xtype: "container",
                      layout: "hbox",
                      items: [
                        { xtype: "textfield", labelWidth: 120, width: 200, fieldLabel: "POS BL/AWB ", name: "POS_BC11", fieldCls: "fieldinput", readOnly: false, labelAlign: "right", emptyText: "Manual", value: "0000", maskRe: /[0-9.]/ },
                        { xtype: "textfield", width: 100, name: "SUBPOS_BC11", fieldCls: "fieldinput", readOnly: false, emptyText: "Manual", value: "0000", maskRe: /[0-9.]/ },
                        { xtype: "textfield", width: 100, name: "SUBSUBPOS_BC11", fieldCls: "fieldinput", readOnly: false, emptyText: "Manual", value: "0000", maskRe: /[0-9.]/ },
                      ],
                    },
                  ],
                },
              ],
            },
            { xtype: "container", height: 5 },
            {
              xtype: "container",
              layout: "hbox",
              flex: 1,
              items: [
                {
                  xtype: "fieldset",
                  title: "28. Nomor, Ukuran, dan Tipe Peti Kemas",
                  layout: "vbox",
                  flex: 1,
                  bodyPadding: "5 0 0 0",
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDdokumen_draft_kontainer",
                      emptyText: "No Matching Records",
                      width: 495,
                      height: 200,
                      plugins: {
                        cellediting: {
                          clicksToEdit: 1,
                        },
                      },
                      store: new Ext.data.Store({
                        data: [],
                        fields: ["NOMOR_KONTAINER", "KODE_UKURAN_KONTAINER", "KODE_TIPE_KONTAINER", "KETERANGAN"],
                      }),
                      columns: [
                        { header: "ID", dataIndex: "ID", sortable: true, width: 65, filter: { xtype: "textfield" }, hidden: true, align: "center" },
                        { xtype: "rownumberer", width: 40 },
                        {
                          header: "No Kontainer",
                          dataIndex: "NOMOR_KONTAINER",
                          sortable: true,
                          width: 120,
                          editor: {
                            xtype: "textfield",
                            allowBlank: false,
                          },
                        },
                        {
                          header: "Ukuran",
                          dataIndex: "KODE_UKURAN_KONTAINER",
                          sortable: true,
                          width: 100,
                          editor: {
                            xtype: "combo",
                            typeAhead: true,
                            triggerAction: "all",
                            store: [
                              ["20", "20 FEET"],
                              ["40", "40 FEET"],
                              ["45", "45 FEET"],
                            ],
                          },
                        },
                        {
                          header: "Type",
                          dataIndex: "KODE_TIPE_KONTAINER",
                          sortable: true,
                          width: 100,
                          editor: {
                            xtype: "combo",
                            typeAhead: true,
                            triggerAction: "all",
                            store: [["F", "FCL"]],
                          },
                        },
                        {
                          header: "Keterangan",
                          dataIndex: "KETERANGAN",
                          sortable: true,
                          flex: 1,
                          editor: {
                            xtype: "textfield",
                            allowBlank: false,
                          },
                        },
                        {
                          xtype: "actioncolumn",
                          width: 25,
                          menuDisabled: true,
                          sortable: false,
                          items: [
                            {
                              icon: vconfig.getstyle + "icon/delete.ico",
                              handler: function (grid, rowIndex, colIndex) {
                                grid.getStore().removeAt(rowIndex);
                              },
                            },
                          ],
                        },
                      ],
                      tbar: [
                        {
                          xtype: "button",
                          pid: "btinput_kontainer",
                          text: "input",
                          icon: vconfig.getstyle + "icon/new.ico",
                          tooltip: "Input Data Kontainer",
                          handler: function () {
                            var GRID = Ext.ComponentQuery.query("aw_dokumen_out_draft FRMdokumen_draft_out grid[pid=GRIDdokumen_draft_kontainer]")[0];
                            var rec = {
                              NOMOR_KONTAINER: "XXXX1234",
                              KODE_UKURAN_KONTAINER: "",
                              KODE_TIPE_KONTAINER: "F",
                              KETERANGAN: "",
                            };
                            GRID.getStore().insert(0, rec);
                            GRID.getStore().commitChanges();
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: "container",
                  width: 5,
                },
                {
                  xtype: "fieldset",
                  title: "29. Jumlah dan jenis kemasan",
                  layout: "vbox",
                  flex: 1,
                  bodyPadding: "5 0 0 0",
                  items: [
                    {
                      xtype: "grid",
                      pid: "GRIDdokumen_draft_kemasan",
                      emptyText: "No Matching Records",
                      width: 495,
                      height: 200,
                      plugins: {
                        cellediting: {
                          clicksToEdit: 1,
                        },
                      },
                      store: new Ext.data.Store({
                        data: [],
                        fields: ["JUMLAH_KEMASAN", "KODE_JENIS_KEMASAN", "KETERANGAN", "MERK_KEMASAN"],
                      }),
                      columns: [
                        { xtype: "rownumberer", width: 40 },
                        {
                          header: "Jumlah",
                          dataIndex: "JUMLAH_KEMASAN",
                          sortable: true,
                          width: 80,
                          editor: {
                            xtype: "textfield",
                            allowBlank: false,
                          },
                        },
                        {
                          header: "Keterangan",
                          dataIndex: "KETERANGAN",
                          sortable: true,
                          width: 200,
                          editor: {
                            xtype: "combo",
                            reference: "cbo_keterangan",
                            publishes: "value",
                            typeAhead: true,
                            valueField: "URAIAN_KEMASAN",
                            displayField: "URAIAN_KEMASAN",
                            queryMode: "local",
                            anchor: "-15",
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
                                url: vconfig.service_api + "referensi_kemasan/referensi_kemasans",
                                reader: {
                                  type: "json",
                                  rootProperty: "Rows",
                                  totalProperty: "TotalRows",
                                  successProperty: "success",
                                },
                              },
                            },
                            listeners: {
                              select: function (cmp, rec) {
                                var GRID = Ext.ComponentQuery.query("aw_dokumen_out_draft FRMdokumen_draft_out grid[pid=GRIDdokumen_draft_kemasan]")[0];
                                var sm = GRID.getSelectionModel();
                                var rs = sm.getSelection()[0];
                                rs.set({
                                  KODE_JENIS_KEMASAN: rec.data.KODE_KEMASAN,
                                });
                                rs.commit();
                              },
                            },
                          },
                        },
                        {
                          header: "Kode",
                          dataIndex: "KODE_JENIS_KEMASAN",
                          sortable: true,
                          width: 50,
                        },
                        {
                          header: "Merk",
                          dataIndex: "MERK_KEMASAN",
                          sortable: true,
                          flex: 1,
                          editor: {
                            xtype: "textfield",
                            allowBlank: false,
                          },
                        },
                        {
                          xtype: "actioncolumn",
                          width: 25,
                          menuDisabled: true,
                          sortable: false,
                          items: [
                            {
                              icon: vconfig.getstyle + "icon/delete.ico",
                              handler: function (grid, rowIndex, colIndex) {
                                grid.getStore().removeAt(rowIndex);
                              },
                            },
                          ],
                        },
                      ],
                      tbar: [
                        {
                          xtype: "button",
                          pid: "btinput_kemasan",
                          text: "input",
                          icon: vconfig.getstyle + "icon/new.ico",
                          tooltip: "Input Data Kemasan",
                          handler: function () {
                            var GRID = Ext.ComponentQuery.query("aw_dokumen_out_draft FRMdokumen_draft_out grid[pid=GRIDdokumen_draft_kemasan]")[0];
                            var rec = {
                              JUMLAH_KEMASAN: "",
                              KODE_JENIS_KEMASAN: "",
                              KETERANGAN: "",
                              MERK_KEMASAN: "",
                            };
                            GRID.getStore().insert(0, rec);
                            GRID.getStore().commitChanges();
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },

        {
          title: "Sumber Data",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "grid",
              pid: "GRIDsumberdata",
              emptyText: "No Matching Records",
              autoScroll: true,
              flex: 1,
              plugins: ["filterfield"],
              viewConfig: {
                enableTextSelection: true,
                features: [
                  {
                    ftype: "summary",
                    dock: "bottom",
                  },
                ],
              },
              store: "",
              columns: [
                { xtype: "rownumberer", width: 40 },
                {
                  text: "<b>INVOICE DATA</b>",
                  columns: [
                    { header: "CLIENT", dataIndex: "CUST_CODE", sortable: true, width: 75, filter: { xtype: "textfield" } },
                    { header: "INVOICE", dataIndex: "SA_NO", sortable: true, width: 120, filter: { xtype: "textfield" } },
                    { header: "DATE", dataIndex: "SA_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "PART CODE", dataIndex: "PART_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "NOMOR HS", dataIndex: "NOMOR_HS", sortable: true, width: 100, filter: { xtype: "textfield" } },

                    {
                      header: "TOTAL ITEM", dataIndex: "ARRIV_PLAN_NUMBER", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatqty",
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                      },
                    },
                    { header: "UOM", dataIndex: "PART_UNIT", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "PRICE", dataIndex: "PRICE", sortable: true, width: 80, align: "right", filter: { xtype: "textfield" }, renderer: "formatamount", },
                    { header: "NDPBM", dataIndex: "NDPBM", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatamount", },
                    {
                      header: "AMOUNT", dataIndex: "AMOUNT", sortable: true, width: 150, align: "right", filter: { xtype: "textfield" }, renderer: "formatamount",
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                      },
                    },
                    {
                      header: "AMOUNT_RUPIAH", dataIndex: "AMOUNT_RUPIAH", sortable: true, width: 150, align: "right", renderer: "formatamount", filter: { xtype: "textfield" },
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                      },
                    },
                  ],
                },
                {
                  text: "  ",
                  width: 10,
                },
              ],
              bbar: {
                xtype: "pagingtoolbar",
                displayInfo: true,
                displayMsg: "Total Data {2}",
                emptyMsg: "No topics to display",
              },
              tbar: ["-"],
            },
          ],
        },
        {
          title: "EXBC FINISH GOOD",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "grid",
              pid: "GRIDexbcfg",
              emptyText: "No Matching Records",
              autoScroll: true,
              flex: 1,
              plugins: ["filterfield"],
              viewConfig: {
                enableTextSelection: true,
              },
              store: "",
              plugins: [
                "filterfield",
                {

                  ptype: "rowwidget",
                  pluginId: "rowwidgetPlugin",
                  selectRowOnExpand: true,
                  widget: {
                    xtype: "grid",
                    store: {
                      autoLoad: true,
                      remoteSort: false,
                      remoteFilter: false,
                      pageSize: 0,
                      fields: [
                        //
                        { name: "IN_SERI_BAHAN_BAKU", type: "int" },
                      ],
                      proxy: {
                        type: "ajax",
                        disableCaching: false,
                        noCache: false,
                        headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
                        actionMethods: { read: "POST" },
                        url: vconfig.service_api + "sync_doc_out_aw/sync_doc_out_aws",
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
                            var FRM = Ext.ComponentQuery.query("FRMdokumen_draft_out form")[0];
                            var GRIDexbcfg = Ext.ComponentQuery.query("FRMdokumen_draft_out grid[pid=GRIDexbcfg]")[0];

                            var sm = GRIDexbcfg.getSelectionModel();
                            var rs = sm.getSelection()[0].data;
                            //var vdt = FRM.getValues(false, false, false, true);


                            var GRIDinvoice = Ext.ComponentQuery.query("popup_invoice grid[pid=GRIDpopup_invoice_select]")[0];
                            var dtselect = GRIDexbcfg.getSelectionModel().getSelection();
                            console.log(GRIDinvoice);
                            var list_invoice = [];
                            Ext.each(dtselect, function (item) {
                              list_invoice.push({
                                INVOICE_NO: item.data.INVOICE_NO,
                              });
                            });
                            operation.setParams({
                              method: "get_exbc_per_lot",
                              invoice: Ext.encode(list_invoice),
                              KODE_LOT: rs.KODE_LOT,
                              MODE: 'exbc',
                            });
                          } catch (ex) {
                            COMP.TipToast.toast("Error", ex.message, { cls: "danger", delay: 2000 });
                          }
                        },
                      },
                    },
                    plugins: ["filterfield"],
                    columns: [
                      {
                        text: "  ",
                        width: 10,
                      },
                      {
                        text: "<b>EXBC DATA </b>",
                        columns: [
                          { header: "BCTYPE BB", dataIndex: "IN_KODE_DOKUMEN_ASAL", sortable: true, width: 60, filter: { xtype: "textfield" } },
                          { header: "NO AJU BB", dataIndex: "IN_NOMOR_AJU_ASAL", sortable: true, width: 190, filter: { xtype: "textfield" } },
                          { header: "NO DAFTAR BB", dataIndex: "IN_NOMOR_DAFTAR_ASAL", sortable: true, width: 100, filter: { xtype: "textfield" } },
                          { header: "TGL DAFTAR BB", dataIndex: "IN_TANGGAL_DAFTAR_ASAL", sortable: true, width: 80, filter: { xtype: "textfield" } },
                          { header: "SERI BARANG BB", dataIndex: "IN_SERI_BAHAN_BAKU", sortable: true, width: 80, filter: { xtype: "textfield" } },
                          { header: "PART NO BB", dataIndex: "IN_KODE_BARANG_BB", sortable: true, width: 100, filter: { xtype: "textfield" } },
                          { header: "QTY BB", dataIndex: "BOM_CONSUMPTION", sortable: true, width: 80, filter: { xtype: "textfield" } },
                          { header: "CIF BB", dataIndex: "IN_CIF_BB", sortable: true, width: 120, filter: { xtype: "textfield" } },
                          { header: "HARGA PENYERAHAN BB", dataIndex: "IN_HARGA_PENYERAHAN", sortable: true, width: 100, filter: { xtype: "textfield" } },
                          { header: "ARTICLE CODE ", dataIndex: "ARTICLE_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                          { header: "LOT NO ", dataIndex: "LOT_NO", sortable: true, width: 100, filter: { xtype: "textfield" } },
                        ],
                      },
                    ],
                  },
                },
              ],

              columns: [
                { xtype: "rownumberer", width: 40 },
                {
                  text: "<b>INVOICE DATA</b>",
                  columns: [
                    { header: "CLIENT", dataIndex: "CUST_CODE", sortable: true, width: 75, filter: { xtype: "textfield" } },
                    { header: "INVOICE", dataIndex: "SA_NO", sortable: true, width: 120, filter: { xtype: "textfield" } },
                    { header: "DATE", dataIndex: "SA_DATE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "ARTICLE CODE", dataIndex: "ARTICLE_CODE", sortable: true, width: 100, filter: { xtype: "textfield" } },
                    { header: "PART CODE", dataIndex: "PART_CODE", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "MPQ", dataIndex: "MPQ", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    { header: "KODE LOT", dataIndex: "KODE_LOT", sortable: true, width: 150, filter: { xtype: "textfield" } },
                    {
                      header: "TOTAL ITEM", dataIndex: "QTY_LOT", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatqty",
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                      },
                    },
                    { header: "UOM", dataIndex: "PART_UNIT", sortable: true, width: 80, filter: { xtype: "textfield" } },
                    { header: "PRICE", dataIndex: "PRICE", sortable: true, width: 80, align: "right", filter: { xtype: "textfield" }, renderer: "formatamount", },
                    { header: "NDPBM", dataIndex: "NDPBM", sortable: true, width: 80, filter: { xtype: "textfield" }, renderer: "formatamount", },
                    {
                      header: "AMOUNT", dataIndex: "AMOUNT", sortable: true, width: 150, align: "right", filter: { xtype: "textfield" }, renderer: "formatamount",
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                      },
                    },
                    {
                      header: "AMOUNT_RUPIAH", dataIndex: "AMOUNT_RUPIAH", sortable: true, width: 150, align: "right", renderer: "formatamount", filter: { xtype: "textfield" },
                      summaryType: "sum",
                      summaryRenderer: function (value, summaryData, dataIndex) {
                        return '<span style="font-weight:bold;font-size:11px;">' + Ext.util.Format.number(value, "0,000.00/i") + "</span>";
                      },
                    },
                  ],
                },

                {
                  text: "  ",
                  width: 10,
                },
              ],
              bbar: {
                xtype: "pagingtoolbar",
                displayInfo: true,
                displayMsg: "Total Data {2}",
                emptyMsg: "No topics to display",
              },
              tbar: ["-"],
            },
          ],
        },

        {
          title: "Lampiran Dokumen",
          layout: { type: "vbox", pack: "start", align: "stretch" },
          items: [
            {
              xtype: "fieldset",
              title: "Lampiran Dokumen",
              layout: "vbox",
              flex: 1,
              height: 250,
              items: [
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [{ xtype: "textfield", labelWidth: 120, width: 400, fieldLabel: "No Kontrak", name: "NOMOR_KONTRAK", fieldCls: "fieldinput", readOnly: false }],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [{ xtype: "datefield", labelWidth: 120, width: 250, fieldLabel: "Tanggal Kontrak", name: "TANGGAL_KONTRAK", fieldCls: "fieldinput", format: "Y-m-d", readOnly: false }],
                },
                {
                  xtype: "container",
                  layout: "hbox",
                  items: [{ xtype: "datefield", labelWidth: 120, width: 250, fieldLabel: "Tanggal Habis Kontrak", name: "TANGGAL_HABIS_KONTRAK", fieldCls: "fieldinput", format: "Y-m-d", readOnly: false }],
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
      items: ["-", { xtype: "button", pid: "btsavedokumendraft", text: "Simpan Dokumen Draft", icon: vconfig.getstyle + "icon/save.ico", tooltip: "Simpan Dokumen Draft" }],
      // other options....
    },
  ],
  listeners: {
    afterrender: "awFRMdokumen_draft_out_load",
  },
});
