<?php
class Minv_fg_in_aw extends CI_Model {

    function read($param){
        switch ($param["method"]) {
            case "read_group_machine":
                return $this->read_group_machine($param);
                break;        
            case "read_in_fg":
                return $this->read_in_fg($param);
                break;
            case "callMySP" :
                return $this->callMySP($param); 
                break;
            case "get_detail_bom" :
                return $this->get_detail_bom($param); 
                break ;
            case "get_detail_lot" :
                return $this->get_detail_lot($param); 
                break ;    
            default:
              return false;
          }
    }
    function read_group_machine($param){
        $this->load->database();
        $this->db->select("
        A.MACHINE
        ");
        $this->db->from("
        (
            SELECT 'ALL DATA' as MACHINE
            UNION ALL
            SELECT DISTINCT(A.MACHINE
             FROM wh_fg_in_aw A) A
        ");
        
        $query = $this->db->get();
        $rows = $query->result_array();
        return json_encode($rows );
    }
    
    function read_in_fg($param){
        $this->load->database();
        $this->db->distinct();
        $this->db->select ("
            ARTICLE_CODE 
            , PART_CODE 
            , FORMAT(PROD_DATE ,'yyyy-MM-dd') as PROD_DATE
            , COUNT(RECEIVE_LOT_NO) AS COIL 
            , STOCK_MPQ 
        ");
        $this->db->from("AW_TRN_FG_IN A");

        $this->db->group_by("
        ARTICLE_CODE 
        , PART_CODE 
        , FORMAT(PROD_DATE ,'yyyy-MM-dd')
        , STOCK_MPQ 
        ");

        
        $arr_field = array(
            'A.ARTICLE_CODE'=>'ARTICLE_CODE',
            'A.PART_CODE' => 'PART_CODE',
           "FORMAT(PROD_DATE ,'yyyy-MM-dd')"  => 'PROD_DATE',
            'A.STOCK_MPQ' => 'STOCK_MPQ',
            'A.RECEIVE_TO' => 'AREA',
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
        }else {
            $this->db->order_by("FORMAT(PROD_DATE ,'yyyy-MM-dd') DESC,  A.PART_CODE ASC ");
        }
        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'],$param['start']);
        }
        
        $query = $this->db->get();
        $rows = $query->result_array();
        #die ($this->db->last_query());
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function read_in_fg_live($param){
        $this->load->database();
        $this->db->distinct();
        $this->db->select ("
            ARTICLE_CODE 
            , PART_CODE 
            , PROD_DATE 
            , COUNT(RECEIVE_LOT_NO) AS COIL 
            , STOCK_MPQ 
            , RECEIVE_TO AS AREA
        ");
        $this->db->from("AW_TRN_FG_IN A");

        $this->db->group_by("
        ARTICLE_CODE 
        , PART_CODE 
        , PROD_DATE
        , STOCK_MPQ 
        , RECEIVE_TO
        ");

        
        $arr_field = array(
            'A.ARTICLE_CODE'=>'ARTICLE_CODE',
            'A.PART_CODE' => 'PART_CODE',
            'A.PROD_DATE' => 'PROD_DATE',
            'A.STOCK_MPQ' => 'STOCK_MPQ',
            'A.RECEIVE_TO' => 'AREA',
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
        #die ($this->db->last_query());
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function callMySP($param){
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_FG_GET_WMS_AW
        @VUSERNAME=?,
        
        @VPRODDATE=?, 
        @VMODULE=?,
        @VDATA=?, 
        @SUPRESS_RESULTS=?
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'],
            
            '@VPRODDATE' =>  $param['proddate'], 
            '@VMODULE' => $param['module'], 
            '@VDATA'=> '', 
            '@SUPRESS_RESULTS' => '0'
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        if($param['module']==='proses'){
            $result = $this->db->query($SQL_CALLSP, $data);
            $row = $result->row_array();
            
            return json_encode($row );

        } else {
            $rows = $result->result_array();
            $data = array(
                    'Rows' => $rows
                 );
            return json_encode($data );

        }

    } 
    
    function get_detail_bom($param){
        $this->load->database();
        $this->db->distinct();
        $this->db->select(" 
            A.MAPP_PARTNO AS PART_CODE
            , B.RM_NAME as PART_NAME
            , A.FG_MPQ            
            , B.CONVERTION AS CONVERTION 
            , B.QTY AS BOM_QTY 
            , A.QTY_BOM AS BOM_CONSUMPTION 
            , C.NOMOR_DAFTAR 
            , C.NOMOR_AJU
            , C.INVOICE_NO AS NOMOR_INVOICE
            , C.JUMLAH_SATUAN AS DOC_QTY 
            , A.QTY_LOT AS TOTAL_LOT 
            
        "); 
        $this->db->from('AW_TRN_PROD_DETAIL A');
        #$this->db->join('AW_MST_PART B', 'A.MAPP_PARTNO = B.PART_NO', 'left');
        $this->db->join('VW_AW_MST_BOM_FG B', 'A.ARTICLE_CODE = B.ARTICLE_CODE AND A.PART_NO = B.RM_CODE', 'LEFT');
        $this->db->join('AW_TRN_WIP_DETAIL_OUT  C', 'C.ARTICLE_CODE = A.ARTICLE_CODE AND C.PRODSEQ = A.PRODSEQ AND A.MAPP_PARTNO = C.MAPP_PARTNO', 'left');
        $this->db->where(
        "
        A.ARTICLE_CODE='".$param['ARTICLE_CODE']."' AND
        A.PROD_DATE= FORMAT(cast('".$param['PROD_DATE']."' as date),'yyyy-MM-dd') 
        "
        );
        
        $arr_field = array(
            'C.MAPP_PARTNO'=>'PART_CODE',
            'B.RM_NAME'=>'PART_NAME',
            'A.QTY'=>'BOM_QTY',
            'A.QTY_BOM' => 'BOM_CONSUMPTION',
            'C.NOMOR_DAFTAR' => 'NOMOR_DAFTAR',
            'C.NOMOR_AJU' => 'NOMOR_AJU',
            'C.INVOICE_NO' => 'NOMOR_INVOICE',
            'C.JUMLAH_SATUAN' => 'DOC_QTY'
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
        #die ($this->db->last_query());
        $debug = $this->db->last_query();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows, 
                        'DEBUG' => $debug,
                     );
        return json_encode($data );
        
    }
    function get_detail_bom_live($param){
        $this->load->database();
        $this->db->distinct();
        $this->db->select(" 
            A.MAPP_PARTNO AS PART_CODE
            , B.PART_NAME
            , A.QTY AS BOM_QTY 
            , A.QTY_BOM AS BOM_CONSUMPTION 
            , C.NOMOR_DAFTAR 
            , C.NOMOR_AJU
            , C.INVOICE_NO AS NOMOR_INVOICE
            , C.JUMLAH_SATUAN AS DOC_QTY 
            
        "); 
        $this->db->from('AW_TRN_PROD_DETAIL A');
        $this->db->join('AW_MST_PART B', 'A.MAPP_PARTNO = B.PART_NO', 'left');
        $this->db->join('AW_TRN_PROD_EXBC  C', 'C.ARTICLE_CODE = A.ARTICLE_CODE AND C.PRODSEQ = A.PRODSEQ AND A.MAPP_PARTNO = C.MAPP_PARTNO', 'left');
        $this->db->where(
        "
        A.ARTICLE_CODE='".$param['ARTICLE_CODE']."' AND
        A.PROD_DATE= FORMAT('".$param['PROD_DATE']."','yyyy-MM-dd') 
        "
        );
        
        $arr_field = array(
            'C.MAPP_PARTNO'=>'PART_CODE',
            'B.PART_NAME'=>'PART_NAME',
            'A.QTY'=>'BOM_QTY',
            'A.QTY_BOM' => 'BOM_CONSUMPTION',
            'C.NOMOR_DAFTAR' => 'NOMOR_DAFTAR',
            'C.NOMOR_AJU' => 'NOMOR_AJU',
            'C.INVOICE_NO' => 'NOMOR_INVOICE',
            'C.JUMLAH_SATUAN' => 'DOC_QTY'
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
        $debug = $this->db->last_query();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows, 
                        'DEBUG' => $debug,
                     );
        return json_encode($data );
        
    }
    function get_detail_lot($param) 
    {
        $this->load->database();
        $this->db->distinct();
        $this->db->select(" 
            A.ARTICLE_CODE 
            , A.RECEIVE_LOT_NO AS LOT_NO 
            , FORMAT(A.PROD_DATE , 'yyyy-MM-dd') as PROD_DATE
            , A.PART_CODE AS FG_NAME
            , A.STOCK_MPQ AS MPQ 
        "); 
        $this->db->from('AW_TRN_FG_IN A');
        $this->db->where(
        "
        A.ARTICLE_CODE='".$param['ARTICLE_CODE']."' AND
        FORMAT(A.PROD_DATE, 'yyyy-MM-dd') = '".$param['PROD_DATE']."'
        "
        );
        
        $arr_field = array(
            'A.ARTICLE_CODE'=>'ARTICLE_CODE',
            'A.RECEIVE_LOT_NO'=>'LOT_NO',
            "FORMAT(A.PROD_DATE , 'yyyy-MM-dd') "=>'PROD_DATE',
            'A.PART_CODE' => 'FG_NAME',
            'A.STOCK_MPQ' => 'MPQ',
            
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
        }else {
            $this->db->order_by ("A.RECEIVE_LOT_NO");
        }
        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'],$param['start']);
        }
        
        $query = $this->db->get();
        $rows = $query->result_array();
        $debug = $this->db->last_query();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows, 
                        'DEBUG' => $debug,
                     );
        return json_encode($data );
    }

}