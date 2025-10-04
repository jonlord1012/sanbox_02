<?php
class Minv_wnt_in extends CI_Model {

    function read($param){
        switch ($param["method"]) {
            case "read_in":
                return $this->read_in($param);
                break;
            case "read_sumberdata":
                return $this->read_sumberdata($param);
                break;
            case "read_list_source_lp":
                return $this->read_list_source_lp($param);
                break;
            case "read_list_source_kurir":
                return $this->read_list_source_kurir($param); 
                break;
            case "read_list_source_molts":
                return $this->read_list_source_molts($param);
                break;
            case "read_list_periode_molts":
                return $this->read_list_periode_molts($param);
                break;                
            default:
              return false;
          }
    }
    function read_in($param){
        $this->load->database();
        $this->db->select("
        A.RECEIPT_DATE,
        B.APPROVE_USER,
        B.APPROVE_DATE,
        A.RECEIPT_NO,
        A.INVOICE_NO,
        A.PART_NO,
        A.MAPP_PARTNO,
        C.PART_NAME,
        A.INVOICE_QTY,
        A.RECEIPT_QTY,
        A.SUMBER_DATA,
        A.JENIS_INPUT,
        A.BC_TYPE,
        A.NOMOR_AJU,
        A.TANGGAL_AJU,
        A.NOMOR_DAFTAR,
        A.TANGGAL_DAFTAR,
        A.SUPPLIER_KODE_INTERNAL,
        A.SUPPLIER_NAME,
        A.CREATE_USER,
        FORMAT(A.CREATE_DATE,'yyyy-MM-dd') as CREATE_DATE
        
        ");
        $this->db->from("wh_inv_detail A");
        $this->db->join("mst_part C","A.MAPP_PARTNO = C.PART_NO","left");
        $this->db->join("wh_inv_header B","A.RECEIPT_NO = B.RECEIPT_NO","left");
        $this->db->where("
         A.SUMBER_DATA IN ('WNT','MOLTS','LP')
        ");
        $arr_field = array(
            'A.NOMOR_AJU'=>'NOMOR_AJU',
            'A.TANGGAL_AJU'=>'TANGGAL_AJU',
            'A.NOMOR_DAFTAR'=>'NOMOR_DAFTAR', 
            'A.PART_NO'=>'PART_NO'
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->like(array_search($val['property'],$arr_field),$val['value']);
            }
        }

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'],true);
            foreach ($keyval as $key =>$val ) {
                $this->db->order_by( $val["property"], $val['direction']);
            }
        }
        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'],$param['start']);
        }
        
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function read_sumberdata($param){
        $this->load->database();
        $SQL = "
        SELECT DISTINCT MODE_CODE,MODE_NAME,A.MODE_SHORT FROM a_matrix A
        WHERE
        A.MODE_CATEGORY='RECEIVING_MATERIAL_WNT'
        ORDER BY A.MODE_SHORT
        ";
        $result = $this->db->query($SQL);
        $rows = $result->result_array();
        return json_encode($rows);
    }

    function read_list_source_lp($param){
        $this->load->database();
        $varlike=" ";

        $arr_field = array(
            'C.VENDOR'=>'VENDOR',
            'D.NAMA'=>'NAMA',
            'C.BC_TYPE'=>'BC_TYPE',
            'C.INVOICE_NO'=>'INVOICE_NO',
            'C.NOMOR_AJU'=>'NOMOR_AJU',
            'C.TANGGAL_AJU'=>'TANGGAL_AJU',
            'C.NOMOR_DAFTAR'=>'NOMOR_DAFTAR',
            'C.GR_SUPPLIERNO'=>'GR_SUPPLIERNO'
        );

        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    //$this->db->like(array_search($val['property'],$arr_field),$val['value']);
                    $varlike = $varlike . " AND " . array_search($val['property'],$arr_field) . " like '%" . $val['value'] . "%'";

            }
        }


        $query = $this->db->query("
        SELECT DISTINCT TOP 25 
            SD.MODE_SOURCE, 
            SD.INVOICE_NO, 
            SD.BC_TYPE, 
            SD.NOMOR_AJU, 
            SD.TANGGAL_AJU, 
            SD.NOMOR_DAFTAR, 
            SD.TANGGAL_DAFTAR, 
            SD.MAPP_SUPPLIER, 
            rp.NAMA, 
            rp.KODE_LP AS VENDOR 
        FROM 
            VW_SUMBERDATA SD
        LEFT JOIN 
            referensi_pemasok rp on rp.KODE_INTERNAL = SD.MAPP_SUPPLIER 
        WHERE 
            SD.MODE_SOURCE='LP'
        ",false);
        
        $rows = $query->result_array();
        $data = array(
                    //'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }

    function read_list_source_kurir($param){
        $this->load->database();
        $varlike=" ";

        $arr_field = array(
            'C.VENDOR'=>'VENDOR',
            'D.NAMA'=>'NAMA',
            'C.BC_TYPE'=>'BC_TYPE',
            'C.INVOICE_NO'=>'INVOICE_NO',
            'C.NOMOR_AJU'=>'NOMOR_AJU',
            'C.TANGGAL_AJU'=>'TANGGAL_AJU',
            'C.NOMOR_DAFTAR'=>'NOMOR_DAFTAR',
            'C.GR_SUPPLIERNO'=>'GR_SUPPLIERNO'
        );

        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    //$this->db->like(array_search($val['property'],$arr_field),$val['value']);
                    $varlike = $varlike . " AND " . array_search($val['property'],$arr_field) . " like '%" . $val['value'] . "%'";

            }
        }


        $query = $this->db->query("
        SELECT DISTINCT TOP 25 
            SD.MODE_SOURCE, 
            SD.INVOICE_NO, 
            SD.BC_TYPE, 
            SD.NOMOR_AJU, 
            SD.TANGGAL_AJU, 
            SD.NOMOR_DAFTAR, 
            SD.TANGGAL_DAFTAR, 
            SD.MAPP_SUPPLIER, 
            rp.NAMA, 
            rp.KODE_LP AS VENDOR 
        FROM 
            VW_SUMBERDATA SD
        LEFT JOIN 
            referensi_pemasok rp on rp.KODE_INTERNAL = SD.MAPP_SUPPLIER 
        WHERE 
            SD.MODE_SOURCE='KURIR'
        ",false);
        
        $rows = $query->result_array();
        $data = array(
                    //'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }

    function read_list_periode_molts($param){
        $this->load->database(); 
        #$query = $this->db->query("SELECT * FROM tr_periode WHERE order by TANGGAL_PERIODE DESC ");
        $this->db->select("PERIODE_ID, TANGGAL_PERIODE, REMARKS, IS_CLOSED ");
        $this->db->from('tr_periode');
        $this->db->where('IS_CLOSED = 0');
        $this->db->order_by('TANGGAL_PERIODE', 'desc');
        
        
        $arr_field = array(
            'PERIODE_ID'=>'PERIODE_ID',
            'TANGGAL_PERIODE'=>'TANGGAL_PERIODE',
            'REMARKS'=>'REMARKS',
            'IS_CLOSED'=>'IS_CLOSED',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->like(array_search($val['property'],$arr_field),$val['value']);
            }
        }
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
                    //'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }

    function read_list_source_molts($param){
        $this->load->database();
        $query = $this->db->query("
        SELECT DISTINCT TOP 25 
            SD.MODE_SOURCE, 
            SD.INVOICE_NO, 
            SD.BC_TYPE, 
            SD.NOMOR_AJU, 
            SD.TANGGAL_AJU, 
            SD.NOMOR_DAFTAR, 
            SD.TANGGAL_DAFTAR, 
            SD.MAPP_SUPPLIER, 
            rp.NAMA, 
            rp.KODE_LP AS VENDOR 
        FROM 
            VW_SUMBERDATA SD
        LEFT JOIN 
            referensi_pemasok rp on rp.KODE_INTERNAL = SD.MAPP_SUPPLIER 
        WHERE 
            SD.MODE_SOURCE='MOLTS'
            AND SD.NOMOR_DAFTAR IS NOT NULL 
        ",false);
        
        $varlike=" ";

        $arr_field = array(
            'C.VENDOR'=>'VENDOR',
            'D.NAMA'=>'NAMA',
            'C.BC_TYPE'=>'BC_TYPE',
            'C.INVOICE_NO'=>'INVOICE_NO',
            'C.NOMOR_AJU'=>'NOMOR_AJU',
            'C.TANGGAL_AJU'=>'TANGGAL_AJU',
            'C.NOMOR_DAFTAR'=>'NOMOR_DAFTAR',
            'C.GR_SUPPLIERNO'=>'GR_SUPPLIERNO'
        );

        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    //$this->db->like(array_search($val['property'],$arr_field),$val['value']);
                    $varlike = $varlike . " AND " . array_search($val['property'],$arr_field) . " like '%" . $val['value'] . "%'";

            }
        }

        $rows = $query->result_array();
        $data = array(
                    //'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }

    function receiving_wnt_select_aju($param){
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_INV_WNT_IN_SELECT_AJU
        @VMODULE=?,
        @VNOMOR_AJU=?
        ";
        $data = array(
            '@VMODULE' => $param['module'], 
            '@VNOMOR_AJU' =>  $param['nomor_aju']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        
        return json_encode($row);
    }

    function create_receiving($param){
        switch ($param["module"]) {
            case "lp":
                return $this->SP_INV_WNT_IN_MANUAL($param);
                break;
            case "kurir":
                return $this->SP_INV_WNT_IN_MANUAL($param);
                break;
            case "molts":
                return $this->SP_INV_WNT_IN_MANUAL($param);
                break;
            
            default:
              return false;
          }
        
    }
    function SP_INV_WNT_IN_MANUAL($param){
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_INV_WNT_IN_MANUAL
        @VUSERNAME=?,
        @VHEADER=?,
        @VDETAIL=?, 
        @VMODULES=?
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'], 
            '@VHEADER' => $param['header'], 
            '@VDETAIL' =>  $param['detail'],
            '@VMODULES' => $param['module']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        
        return json_encode($row);
    }
    /*
    function receiving_wnt_select_aju($param){
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_INV_WNT_IN_SELECT_AJU
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VMODULE=?,
        @VDATA=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'], 
            '@VUSERNAME' => $param['VUSERNAME'], 
            '@VMODULE' => $param['vmodule'],
            '@VDATA' => $param['vdata']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        
        return json_encode($row);
    }
    */
}