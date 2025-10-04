<?php
class Mmst_fg_aw extends CI_Model
{
    function read($param)
    {
        switch ($param["method"]) {

            case "read_in":
                return $this->read_in($param);
                break;
            case "read_data":
                return $this->read_data($param);
                break;
            case "read_list":
                return $this->read_list($param);
                break;
            default:
                return false;
        }
    }
    function read_in($param)
    {
        $this->load->database();
        $this->db->select("
                  STOCKID
                , CATEINGID
                , STOCKNM
                , INFO
                , PANJANG
                , LEBAR
                , TINGGI
                , WEIGHT
                , SCALARID
                , LAST_UPDATE
                , USERID
                , CODEING
                , CODEING2
                , CARTON_IN_PCS
                , ID_SUPPLIER
                , AVAILABLE
                , CODEING3
                , KIND
                , WSIZE
                , COLOR
                , WIRE_TUBE
                , MPQ
                , ORIGINAL_KIND
                , MOVING_TYPE
                , PRICE1
                , PRICE2
                , CU_WEIGHT
                , PVC_WEIGHT
                , CODE_AW
                , BUPIN
                , NOMOR_HS
            ", false);
        if ($param['ID_COMPANY'] == 'AW') {
            $this->db->from("AW_MST_FINISHGOOD");
        }

        $arr_field = array(
            'STOCKID'  =>  'STOCKID',
            'CATEINGID'  =>  'CATEINGID',
            'STOCKNM'  =>  'STOCKNM',
            'INFO'  =>  'INFO',
            'PANJANG'  =>  'PANJANG',
            'LEBAR'  =>  'LEBAR',
            'TINGGI'  =>  'TINGGI',
            'WEIGHT'  =>  'WEIGHT',
            'SCALARID'  =>  'SCALARID',
            'LAST_UPDATE'  =>  'LAST_UPDATE',
            'USERID'  =>  'USERID',
            'CODEING'  =>  'CODEING',
            'CODEING2'  =>  'CODEING2',
            'CARTON_IN_PCS'  =>  'CARTON_IN_PCS',
            'ID_SUPPLIER'  =>  'ID_SUPPLIER',
            'AVAILABLE'  =>  'AVAILABLE',
            'CODEING3'  =>  'CODEING3',
            'KIND'  =>  'KIND',
            'WSIZE'  =>  'WSIZE',
            'COLOR'  =>  'COLOR',
            'WIRE_TUBE'  =>  'WIRE_TUBE',
            'MPQ'  =>  'MPQ',
            'ORIGINAL_KIND'  =>  'ORIGINAL_KIND',
            'MOVING_TYPE'  =>  'MOVING_TYPE',
            'PRICE1'  =>  'PRICE1',
            'PRICE2'  =>  'PRICE2',
            'CU_WEIGHT'  =>  'CU_WEIGHT',
            'PVC_WEIGHT'  =>  'PVC_WEIGHT',
            'CODE_AW'  =>  'CODE_AW',
            'BUPIN'  =>  'BUPIN',
            'NOMOR_HS'  =>  'NOMOR_HS'

        );

        $this->db->where("CODEING IS NOT NULL AND CODEING <> '' AND CODEING <> '-' ");
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                $this->db->order_by(array_search($val['property'], $arr_field), $val['direction']);
            }
        } else {
            $this->db->order_by("CODEING ASC");
        }
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_data($param)
    {
        $this->load->database();
        $this->db->select("
                  STOCKID
                , CATEINGID
                , STOCKNM
                , INFO
                , PANJANG
                , LEBAR
                , TINGGI
                , WEIGHT
                , SCALARID
                , LAST_UPDATE
                , USERID
                , CODEING
                , CODEING2
                , CARTON_IN_PCS
                , ID_SUPPLIER
                , AVAILABLE
                , CODEING3
                , KIND
                , WSIZE
                , COLOR
                , WIRE_TUBE
                , MPQ
                , ORIGINAL_KIND
                , MOVING_TYPE
                , PRICE1
                , PRICE2
                , CU_WEIGHT
                , PVC_WEIGHT
                , CODE_AW
                , BUPIN
                , NOMOR_HS
                , BINLOC_ID 
            ", false);
        if ($param['ID_COMPANY'] == 'AW') {
            $this->db->from("AW_MST_FINISHGOOD");
        }

        $arr_field = array(
            'STOCKID'  =>  'STOCKID',
            'CATEINGID'  =>  'CATEINGID',
            'STOCKNM'  =>  'STOCKNM',
            'INFO'  =>  'INFO',
            'PANJANG'  =>  'PANJANG',
            'LEBAR'  =>  'LEBAR',
            'TINGGI'  =>  'TINGGI',
            'WEIGHT'  =>  'WEIGHT',
            'SCALARID'  =>  'SCALARID',
            'LAST_UPDATE'  =>  'LAST_UPDATE',
            'USERID'  =>  'USERID',
            'CODEING'  =>  'CODEING',
            'CODEING2'  =>  'CODEING2',
            'CARTON_IN_PCS'  =>  'CARTON_IN_PCS',
            'ID_SUPPLIER'  =>  'ID_SUPPLIER',
            'AVAILABLE'  =>  'AVAILABLE',
            'CODEING3'  =>  'CODEING3',
            'KIND'  =>  'KIND',
            'WSIZE'  =>  'WSIZE',
            'COLOR'  =>  'COLOR',
            'WIRE_TUBE'  =>  'WIRE_TUBE',
            'MPQ'  =>  'MPQ',
            'ORIGINAL_KIND'  =>  'ORIGINAL_KIND',
            'MOVING_TYPE'  =>  'MOVING_TYPE',
            'PRICE1'  =>  'PRICE1',
            'PRICE2'  =>  'PRICE2',
            'CU_WEIGHT'  =>  'CU_WEIGHT',
            'PVC_WEIGHT'  =>  'PVC_WEIGHT',
            'CODE_AW'  =>  'CODE_AW',
            'BUPIN'  =>  'BUPIN',
            'NOMOR_HS'  =>  'NOMOR_HS',
            'BINLOC_ID' => 'BINLOC_ID'

        );

        $this->db->where("CODEING IS NOT NULL AND CODEING <> '' AND CODEING <> '-' ");
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                $this->db->order_by(array_search($val['property'], $arr_field), $val['direction']);
            }
        } else {
            $this->db->order_by("CODEING ASC");
        }
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function read_list($param)
    {
        $this->load->database();
        $this->db->select("
            A.ID,
            A.NOMOR_HS,
            A.TARIF_BM,
            A.TARIF_CUKAI,
            A.TARIF_PPH,
            A.TARIF_PPN,
            A.TARIF_PPNBM,
            A.ID_COMPANY,
            A.CREATE_USER,
            A.CREATE_DATE,
            A.UPDATE_USER,
            A.UPDATE_DATE   
            ", false);
        if ($param['ID_COMPANY'] == 'AW') {
            $this->db->from("AW_MST_FINISHGOOD A");
        } else {
            $this->db->from("AW_MST_FINISHGOOD A");
        }
        $this->db->where("A.ID_COMPANY", $param['ID_COMPANY']);

        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like($val["property"], $val['value'], 'both');
            }
        }

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                $this->db->order_by($val["property"], $val['direction']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $this->db->order_by("A.ID", "DESC");
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function create($param)
    {
        $vdata = json_decode($param['data'], true);
        $field = array(
            "CODEING" => $vdata['CODEING'],
            "STOCKNM" => $vdata['STOCKNM'],
            "CODEING3" => $vdata['CODEING3'],
            "KIND" => $vdata['KIND'],
            "NOMOR_HS" => $vdata['NOMOR_HS'],
            "CODE_AW" => $vdata['CODE_AW'],
            "ORIGINAL_KIND" => $vdata['ORIGINAL_KIND'],
            "COLOR" => $vdata['COLOR'],
            "WSIZE" => $vdata['WSIZE'],
            "MPQ" => $vdata['MPQ'],
        );
        $this->load->database();
        $this->db->set('CREATE_DATE', 'getdate()', false);
        $tableName = '';
        if ($param['ID_COMPANY'] == 'AW') {
            $tableName = "AW_MST_FINISHGOOD";
        } else {
            $tableName = "AW_MST_FINISHGOOD";
        }

        if (! $this->db->insert($tableName, array_filter($field))) {
            $out = array(
                'success' => false,
                'message' => 'Insert Data Failed'
            );
        } else {
            $out = array(
                'success' => 'true',
                'message' => 'Insert Data Success'
            );
        }
        return json_encode($out);
    }
    function update($param)
    {
        $vdata = json_decode($param['data'], true);
        $this->load->database();
        $field = array(
            'PART_NO' => $vdata['PART_NO'],
            'PART_SAPNO' => $vdata['PART_SAPNO'],
            'PART_GROUP' => $vdata['PART_GROUP'],
            'PART_ALIAS' => $vdata['PART_ALIAS'],
            'BASE_PART' => $vdata['BASE_PART'],
            'NOMOR_HS' => $vdata['NOMOR_HS'],
            'PART_NAME' => $vdata['PART_NAME'],
            'PART_DESCRIPTION' => $vdata['PART_DESCRIPTION'],
            'PART_GROUP' => $vdata['PART_GROUP'],
            'PART_CATEGORY' => $vdata['PART_CATEGORY'],
            'PART_TYPE' => $vdata['PART_TYPE'],
            'PART_CONSUMABLE' => $vdata['PART_CONSUMABLE'],
            'PART_UOM' => $vdata['PART_UOM'],
            'PART_MIN_QTY' => $vdata['PART_MIN_QTY'],
            'PART_SVC_LEVEL' => $vdata['PART_SVC_LEVEL'],
            'RACK_NO' => $vdata['RACK_NO'],
            'IS_BOM' => $vdata['IS_BOM'],
            'IS_PARTLIST' => $vdata['IS_PARTLIST'],
            'IS_AUTO_OUT' => $vdata['IS_AUTO_OUT'],
            'ID_COMPANY' => $param['ID_COMPANY'],
            'UPDATE_USER' => $param['VUSERNAME'],
        );
        $this->db->set('UPDATE_DATE', 'getdate()', false);
        $this->db->where('ID', $vdata['ID']);
        $tableName = '';
        if ($param['ID_COMPANY'] == 'AW') {
            $tableName = "AW_MST_FINISHGOOD";
        } else {
            $tableName = "AW_MST_FINISHGOOD";
        }
        if (!$this->db->update($tableName, $field)) {
            $out = array(
                'success' => false,
                'message' => 'Update Data Failed'
            );
        } else {
            $out = array(
                'success' => 'true',
                'message' => 'Update Data Success'
            );
        }
        return json_encode($out);
    }
    function delete($param)
    {
        $vdata = json_decode($param['data'], true);

        $this->load->database();
        $this->db->where('ID', $vdata);
        $tableName = '';
        if ($param['ID_COMPANY'] == 'AW') {
            $tableName = "AW_MST_FINISHGOOD";
        } else {
            $tableName = "AW_MST_FINISHGOOD";
        }
        if (!$this->db->delete($tableName)) {
            $out = array(
                'success' => false,
                'message' => 'Delete Data Failed'
            );
        } else {
            $out = array(
                'success' => 'true',
                'message' => 'Delete Data Success'
            );
        }
        return json_encode($out);
    }
    function module_send($param, $spname)
    {
        $this->load->database();
        $vform = $param["data"];
        $SQL_CALLSP = "EXEC " . $spname . "
        @VMETHOD=?,
        @VDATA=?
        ";
        $data = array(
            '@VMETHOD' => $param["method"],
            '@VDATA' => json_encode($param["data"])
        );

        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        return json_encode($row);
    }

    function SP_AW_MST_FG($param)
    {
        $this->load->database();
        $vform = $param["data"];
        $SQL_CALLSP = "EXEC SP_AW_MST_FG
        @VDATA=?,
        @VUSERNAME=?,
        @VIDCOMPANY=?,
        @VMODE=?
        ";
        $data = array(
            '@VDATA' => $param["data"],
            '@VUSERNAME' => $param["VUSERNAME"],
            '@VIDCOMPANY' => $param["ID_COMPANY"],
            '@VMODE' => $param["mode"],
        );

        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();
        #print_r($this->db->last_query());
        return json_encode($row);
    }

    function SP_AW_BOM_SELECT_PART($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_BOM_SELECT_PART
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VARTICLE_CODE=?, 
        @VDATA=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param["ID_COMPANY"],
            '@VUSERNAME' => $param["VUSERNAME"],
            '@VARTICLE_CODE' => $param["ARTICLE_CODE"],
            '@VDATA' => $param["bom_part"],
        );

        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();
        #print_r($this->db->last_query());
        return json_encode($row);
    }

    function edit($param)
    {
        $vdata = $param['data'];
        $tableName = '';
        if ($param['ID_COMPANY'] == 'AW') {
            $tableName = "AW_MST_FINISHGOOD";
        } else {
            $tableName = "AW_MST_FINISHGOOD";
        }
        $this->load->database();
        $query = $this->db->get_where($tableName, array(
            'CODEING' => $vdata['CODEING']
        ));

        $rows = $query->row_array();

        $query_items = $this->db->get_where('mst_part_hs', array(
            'NOMOR_HS' => $rows['NOMOR_HS']
        ));
        $rows_items = $query_items->result_array();

        $out = array(
            'success' => 'true',
            'message' => 'Data Ditampilkan',
            'data' => $rows,
            'items' => $rows_items
        );
        return json_encode($out);
    }
}