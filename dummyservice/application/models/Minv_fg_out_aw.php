<?php
class Minv_fg_out_aw extends CI_Model
{

    function read($param)
    {
        switch ($param["method"]) {
            case "read_group_machine":
                return $this->read_group_machine($param);
                break;
            case "read_out_fg":
                return $this->read_out_fg($param);
                break;
            case "callMySP":
                return $this->callMySP($param);
                break;
            case "get_detail_delivery":
                return $this->get_detail_delivery($param);
                break;
            case "list_sa":
                return $this->list_sa($param);
                break;
            case "get_delivery":
                return $this->get_delivery($param);
                break;
            case "approve_fg_out":
                return $this->approve_fg_out($param);
                break;
            default:
                return false;
        }
    }
    function read_group_machine($param)
    {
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
        return json_encode($rows);
    }
    function read_out_fg($param)
    {
        $this->load->database();
        $this->db->select("
        A.DELIVERY_DATE 
        , A.DELIVERY_NO 
        , A.CODE_CUSTOMER AS CUSTOMER_CODE 
        , B.GUEST_NAME AS CUSTOMER_NAME 
        , COUNT(A.DELIVERY_NO) AS TOTAL_ITEM 
        , A.NOMORAJU 
        , A.FLAG03 AS SURAT_JALAN 
        ");
        $this->db->from("
            AW_TRN_FG_OUT A 
        ");
        $this->db->join(" AW_MST_CUSTOMERS B", "A.CODE_CUSTOMER = B.GUEST_CODE ", "left");
        $this->db->where("FORMAT(A.DELIVERY_DATE,'yyyy-MM-dd') >=", "'2023-08-31'");

        $this->db->group_by('
              A.DELIVERY_DATE
            , A.DELIVERY_NO 
            , A.CODE_CUSTOMER 
            , B.GUEST_NAME 
            , A.NOMORAJU 
            , A.FLAG03
        ');

        $this->db->distinct();
        $arr_field = array(
            'A.OUT_DATE' => 'DELIVERY_DATE',
            'A.DELIVERY_NO' => 'DELIVERY_NO',
            'A.CODE_CUSTOMER' => 'CUSTOMER_CODE',
            'B.GUEST_NAME' => 'CUSTOMER_NAME',
            'A.NOMORAJU' => 'NOMORAJU', 
            'A.FLAG03' => 'SURAT_JALAN',
            
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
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

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function callMySP($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_FG_AW_SUPPLY_TO_WH
        @VUSERNAME=?,
        @VMODULE=?,
        @VSUPPLYDATE=?, 
        @VDATA=?
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VMODULE' => $param['module'],
            '@VSUPPLYDATE' =>  $param['proddate'],
            '@VDATA' => ''
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        if ($param['module'] === 'proses') {
            $result = $this->db->query($SQL_CALLSP, $data);
            $row = $result->row_array();

            return json_encode($row);
        } else {
            $rows = $result->result_array();
            $data = array(
                'Rows' => $rows
            );
            return json_encode($data);
        }
    }

    function get_detail_delivery($param)
    {
        $this->load->database();
        $this->db->select(" 
            *
            , A.FLAG03 AS SURAT_JALAN
        ");
        $this->db->from('AW_TRN_FG_OUT A');
        $this->db->where(
            "
        A.DELIVERY_NO='" . $param['DELIVERY_NO'] . "' 
        "
        );

        $arr_field = array(
            'A.DELIVERY_DATE' => 'DELIVERY_DATE',
            'A.DELIVERY_NO' => 'DELIVERY_NO',
            'A.ARTICLE_CODE' => 'ARTICLE_CODE',
            'A.PART_NO_AW' => 'PART_NO_AW',
            'A.DELIVERY_LOT_NO' => 'DELIVERY_LOT_NO',
            'A.STOCK_MPQ' => 'STOCK_MPQ',
            'A.DELIVERY_QTY' => 'DELIVERY_QTY',
            'A.UOM' => 'UOM',
            'A.FLAG03' =>'SURAT_JALAN',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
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

        $query = $this->db->get();
        $rows = $query->result_array();
        #die ($this->db->last_query());
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function list_sa ($param) {
        $this->load->database();
        $this->db->distinct();
        $this->db->select(" 
           SA_NO, SA_DATE, INVOICE_NO, INVOICE_DATE, CUST_CODE , 
           NOMOR_AJU, NOMOR_DAFTAR, TANGGAL_AJU, TANGGAL_DAFTAR,
           BC_TYPE
        ");
        $this->db->from('AW_DRAFT_SA A');
        $this->db->where(" FLAG03 IS NULL AND NOMOR_AJU IS NOT NULL ");

        $arr_field = array(
            'A.SA_NO' => 'SA_NO',
            'A.SA_DATE' => 'SA_DATE',
            'A.INVOICE_NO' => 'INVOICE_NO',
            'A.INVOICE_DATE' => 'INVOICE_DATE',
            'A.CUST_CODE' => 'CUST_CODE',
            'A.NOMOR_AJU' => 'NOMOR_AJU',
            'A.NOMOR_DAFTAR' => 'NOMOR_DAFTAR',
            'A.TANGGAL_AJU' => 'TANGGAL_AJU',
            'A.TANGGAL_DAFTAR' => 'TANGGAL_DAFTAR',
            'A.BC_TYPE' => 'BC_TYPE',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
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

        $query = $this->db->get();
        $rows = $query->result_array();
        #die ($this->db->last_query());
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function get_delivery($param){
        $this->load->database();
        $this->db->distinct();
        $this->db->select(" 
            MAX(SA_NO) AS SA_NO 
         ,  MAX(SA_DATE) AS SA_DATE 
         ,  INVOICE_NO 
         ,  INVOICE_DATE 
         ,  MAX(CUST_NAME) AS CUST_NAME 
         ,  MAX(CUST_PART_CODE) AS CUST_PART_CODE
         ,  ARTICLE_CODE 
         ,  MAX(COIL) AS COIL 
         ,  MAX(AMOUNT) AS TOTAL_AMOUNT 
         ,  MAX(AMOUNT) * MAX(NDPBM) AS TOTAL_AMOUNT_IDR 
         ,  MAX(NDPBM) AS NDPBM

        ");
        $this->db->from('AW_DRAFT_SA A');
        $this->db->where(" SA_NO = '". $param['SA_NO']."'");
        $this->db->group_by("A.INVOICE_NO , A.INVOICE_DATE, A.ARTICLE_CODE");

        $arr_field = array(
            'A.SA_NO' => 'SA_NO',
            'A.SA_DATE' => 'SA_DATE',
            'A.INVOICE_NO' => 'INVOICE_NO',
            'A.INVOICE_DATE' => 'INVOICE_DATE',
            'A.CUST_PART_CODE' => 'CUST_PART_CODE',
            'A.ARTICLE_CODE' => 'ARTICLE_CODE',
            'A.COIL' => 'COIL',
            'A.AMOUNT' => 'TOTAL_AMOUNT',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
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

        $query = $this->db->get();
        $rows = $query->result_array();
        #die ($this->db->last_query());
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function approve_fg_out($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_TRN_FG_OUT
        @VUSERNAME=?,
        @VMODULE=?,
        @VSANO=?, 
        @VSJNO=?,
        @VTGLSJ=?,
        @VFKTRNO=?,
        @VTGLFKTR=?
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VMODULE' => $param['module'],
            '@VSANO' =>  $param['sa_no'],
            '@VSJNO' =>  $param['no_surat_jalan'],
            '@VTGLSJ' =>  $param['tgl_surat_jalan'],
            '@VFKTRNO' =>  $param['no_faktur'],
            '@VTGLFKTR' =>  $param['tgl_faktur'],
        );
        #$result = $this->db->query($SQL_CALLSP, $data);
       # if ($param['module'] === 'PROSES') {
            $result = $this->db->query($SQL_CALLSP, $data);
            $row = $result->row_array();

            return json_encode($row);
        /*} else {
            $rows = $result->result_array();
            $data = array(
                'Rows' => $rows
            );
            return json_encode($data);
        #}*/
    }
}