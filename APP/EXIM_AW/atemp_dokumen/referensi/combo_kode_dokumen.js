Ext.define("TDK.EXIM_AW.atemp_dokumen.referensi.combo_kode_dokumen", {
  extend: "Ext.form.field.ComboBox",
  alias: "widget.combo_kode_dokumen",
  width: 200,
  displayField: "KODE_DOKUMEN",
  valueField: "KODE_DOKUMEN",
  fieldCls: "fieldinput",
  allowBlank: false,
  queryMode: "local",
  forceSelection: true,
  typeAhead: true,
  minChars: 0,
  anyMatch: true,
  initComponent: function () {
    var me = this;

    me.store = Ext.create("Ext.data.Store", {
      autoLoad: true,
      remoteSort: false,
      remoteFilter: false,
      pageSize: 0,
      fields: [
        { name: "KODE_DOKUMEN", type: "string" },
        { name: "URAIAN_DOKUMEN", type: "string" },
        {
          name: "CGROUP",
          type: "string",
          convert: function (value, record) {
            var uraian = record.get("URAIAN_DOKUMEN");
            if (uraian.length > 30) {
              uraian = uraian.substring(0, 30) + "...";
            }
            return record.get("KODE_DOKUMEN") + " - " + uraian;
          },
        },
      ],
      proxy: {
        type: "ajax",
        disableCaching: false,
        noCache: false,
        headers: { Authorization: "Bearer " + localStorage.getItem("ST_NJC_JWT") },
        actionMethods: { read: "POST" },
        url: vconfig.service_api + "atemp_dokumen/atemp_dokumens",
        extraParams: {
          method: "list_kode_dokumen",
        },
        reader: {
          type: "json",
          rootProperty: "Rows",
          totalProperty: "TotalRows",
          successProperty: "success",
        },
      },
    });

    me.tpl = Ext.create("Ext.XTemplate", '<ul class="x-list-plain">', '<tpl for=".">', '<li role="option" class="x-boundlist-item">', '<div class="combo-item">{CGROUP}</div>', "</li>", "</tpl>", "</ul>");

    me.listConfig = {
      minWidth: 300,
      getInnerTpl: function () {
        return '<div class="combo-item">{CGROUP}</div>';
      },
      listeners: {
        beforeshow: function (picker) {
          //picker.minWidth = picker.up("combobox").getSize().width;
          picker.minWidth = Math.max(picker.minWidth, picker.up("combobox").getSize().width);
        },
        itemmouseenter: function (view, record, item, index, e, eOpts) {
          Ext.create("Ext.tip.ToolTip", {
            target: item,
            html: record.get("URAIAN_DOKUMEN"),
            dismissDelay: 0,
            showDelay: 50,
          });
        },
      },
    };

    me.callParent(arguments);
  },
});
