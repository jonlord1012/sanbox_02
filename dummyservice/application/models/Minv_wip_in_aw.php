<?php
class Minv_wip_in_aw extends CI_Model {

    function read($param){
        switch ($param["method"]) {
            case "read_list_source_coo":
                return $this->read_list_source_coo($param);
                break;
            case "read_in":
                return $this->read_in($param);
                break;
            case "read_integrasi_pis":
                return $this->read_integrasi_pis($param);
                break;
            default:
              return false;
          }
    }
    function read_in ($param) {
        $this->load->database(); 
        $this->db->distinct(); 
        $this->db->select("
            A.*, B.PART_NAME , C.NOMOR_AJU, C.NOMOR_DAFTAR, C.TANGGAL_AJU, C.TANGGAL_DAFTAR, C.BC_TYPE, C.SERI_BARANG, C.SUMBER_DATA
        ");
        $this->db->from("AW_TRN_RM_STOCK_MOVE A"); 
        $this->db->join ("AW_MST_PART B ", "A.PART_CODE = B.PART_NO", "LEFT");
        $this->db->join ("AW_DRAFT_BICC_BPB C ", "C.PART_NO = A.PART_CODE AND C.ID_SERIALIZED = A.ID_ORI", "LEFT");
        $this->db->where("DESTINATION = 'WIP' AND FLAG1='WIP-IN'"); 

        $arr_field = array(
            "A.TRANSDATE"=>"TRANSDATE",
                "A.INVOICE_NO"=>"INVOICE_NO",
                "A.PART_CODE"=>"PART_CODE",
                "B.PART_NAME"=>"PART_NAME",
                "A.QTY_MOVED"=>"QTY_MOVED",
                
                "C.SUMBER_DATA"=>"SUMBER_DATA",
                "C.BC_TYPE"=>"BC_TYPE",
                "C.NOMOR_AJU"=>"NOMOR_AJU",
                "C.TANGGAL_AJU"=>"TANGGAL_AJU",
                "C.NOMOR_DAFTAR"=>"NOMOR_DAFTAR",
                "C.TANGGAL_DAFTAR"=>"TANGGAL_DAFTAR",
                "C.SERI_BARANG"=>"SERI_BARANG",
                
            );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }
        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

        if (!array_key_exists('sort', $param)) {
            $this->db->order_by("TRANSDATE", "DESC");
        }
        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                $this->db->order_by($val["property"], $val['direction']);
            }
        }
        

        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows, 
            'DEBUG' => $this->db->last_query(),
        );
        return json_encode($data);
    }
    function read_in_OLD($param){
        $this->load->database();
        $this->db->select("
        A.WIN_DATE  ,A.INVOICE_NO,A.MAPP_PARTNO AS PART_NO,
        B.PART_NAME,
        A.WIN_QTY AS QTY,
        CASE 
            WHEN (A.IS_FROM_AW='YES' OR A.IS_FROM_AW=1) THEN 'INTERNAL MAT'
            ELSE A.SUMBER_DATA
        END as SUMBER_DATA,
        A.WIN_INPUT,
        A.BC_TYPE,
        A.NOMOR_AJU,
        FORMAT(A.TANGGAL_AJU,'yyyy-MM-dd') as TANGGAL_AJU,
        A.NOMOR_DAFTAR,
        FORMAT(A.TANGGAL_DAFTAR,'yyyy-MM-dd') as TANGGAL_DAFTAR,
        A.WIN_NO, 
        A.BARCODE,

        A.CREATE_DATE, 
        A.CREATE_USER, 
        A.UPDATE_DATE, 
        A.UPDATE_USER

        ");
        $this->db->from("wh_wip_in_aw A");
        $this->db->join("mst_part_aw B","A.MAPP_PARTNO = B.PART_NO","left");
        
        $arr_field = array(
        "A.WIN_DATE"=>"WIN_DATE",
            "A.INVOICE_NO"=>"INVOICE_NO",
            "A.MAPP_PARTNO"=>"PART_NO",
            "A.SUMBER_DATA"=>"SUMBER_DATA",
            "A.WIN_INPUT"=>"WIN_INPUT",
            "A.BC_TYPE"=>"BC_TYPE",
            "A.NOMOR_AJU"=>"NOMOR_AJU",
            "A.TANGGAL_AJU"=>"TANGGAL_AJU",
            "A.NOMOR_DAFTAR"=>"NOMOR_DAFTAR",
            "A.TANGGAL_DAFTAR"=>"TANGGAL_DAFTAR",
            "A.WIN_NO"=>"WIN_NO",
            "A.CREATE_DATE"=>"CREATE_DATE",
            "A.CREATE_USER"=>"CREATE_USER",
            "A.UPDATE_DATE"=>"UPDATE_DATE",
            "A.UPDATE_USER"=>"UPDATE_USER",
            "A.BARCODE"=>"BARCODE",
            "B.PART_NAME"=>"PART_NAME",
            
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->like(array_search($val['property'],$arr_field),$val['value']);
            }
        }
        
        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'],true);
            foreach ($keyval as $key =>$val ) {
                $this->db->order_by( $val["property"], $val['direction']);
            }
        }
        
        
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
    function read_list_source_coo($param){
        $this->load->database();
        $this->db->select("
            A.VENDOR,
            A.NAMA_VENDOR,
            A.NOMOR_AJU,
            A.TANGGAL_AJU,
            A.NOMOR_DAFTAR,
            A.TANGGAL_DAFTAR,
            A.INVOICE_NO
        ");
        $this->db->from("
        (
            SELECT 
            MAX(A.VENDOR) as VENDOR,
            (SELECT TOP 1 NAMA FROM referensi_pemasok WHERE KODE_INTERNAL=MAX(A.MAPP_SUPPLIER)) as NAMA_VENDOR,
            A.NOMOR_AJU,
            A.INVOICE_NO,
            FORMAT(MAX(A.TANGGAL_AJU),'yyyy-MM-dd') as TANGGAL_AJU,
            MAX( A.NOMOR_DAFTAR) as NOMOR_DAFTAR,
            FORMAT(MAX(A.TANGGAL_DAFTAR),'yyyy-MM-dd') as TANGGAL_DAFTAR
             FROM upload_coo_detail A
            LEFT JOIN tr_bc_header B on A.NOMOR_AJU = B.NOMOR_AJU
            WHERE
            A.MAPP_SUPPLIER IS NOT NULL AND
            A.NOMOR_AJU IS NOT NULL AND
            B.NOMOR_AJU IS NOT NULL 
            
            GROUP BY
            A.INVOICE_NO,
            A.NOMOR_AJU
            HAVING 
            SUM(cast (A.ARRIV_PLAN_NUMBER as NUMERIC(18,5)) ) >
            ISNULL((select SUM(D.RCV_IN) FROM wh_inv_mat_detail D WHERE
            D.INVOICE_NO = A.INVOICE_NO AND A.NOMOR_AJU = D.NOMOR_AJU
            ),0)

        ) A
        ");
        

        $arr_field = array(
            'A.VENDOR'=>'VENDOR',
            'A.NAMA_VENDOR'=>'NAMA_VENDOR',
            'A.NOMOR_AJU'=>'NOMOR_AJU',
            'A.TANGGAL_AJU'=>'TANGGAL_AJU',
            'A.NOMOR_DAFTAR'=>'NOMOR_DAFTAR',
            'A.TANGGAL_DAFTAR'=>'TANGGAL_DAFTAR',
            'A.INVOICE_NO'=>'INVOICE_NO'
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
        
        //$tempdb = clone $this->db;
        //$count= $tempdb->count_all_results(); 
        
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'],$param['start']);
        }
        
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
                    //'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function receiving_select_aju($param){
        
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_INV_MATERIAL_IN_SELECT_AJU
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
            case "coo":
                return $this->SP_INV_MATERIAL_IN_CREATE_COO($param);
                break;
            
            default:
              return false;
          }
        
    }
    function SP_INV_MATERIAL_IN_CREATE_COO($param){
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_INV_MATERIAL_IN_CREATE_COO
        @VUSERNAME=?,
        @VHEADER=?,
        @VDETAIL=?
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'], 
            '@VHEADER' => $param['header'], 
            '@VDETAIL' =>  $param['detail']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        
        return json_encode($row);
    }
}