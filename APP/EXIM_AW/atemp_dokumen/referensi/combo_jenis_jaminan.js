Ext.define("TDK.EXIM_AW.atemp_dokumen.referensi.combo_jenis_jaminan", {
  extend: "Ext.form.field.ComboBox",
  alias: "widget.combo_jenis_jaminan",
  width: 200,
  displayField: "KODE_JENIS_JAMINAN",
  valueField: "KODE_JENIS_JAMINAN",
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
        { name: "KODE_JENIS_JAMINAN", type: "string" },
        { name: "NAMA_JENIS_JAMINAN", type: "string" },
        {
          name: "CGROUP",
          type: "string",
          convert: function (value, record) {
            return record.get("KODE_JENIS_JAMINAN") + " - " + record.get("NAMA_JENIS_JAMINAN");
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
          method: "list_jenis_jaminan",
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
      getInnerTpl: function () {
        return '<div class="combo-item">{CGROUP}</div>';
      },
      listeners: {
        beforeshow: function (picker) {
          picker.minWidth = picker.up("combobox").getSize().width;
        },
      },
    };

    me.callParent(arguments);
  },
});
