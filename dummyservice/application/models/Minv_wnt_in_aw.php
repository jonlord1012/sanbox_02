<?php
class Minv_wnt_in_aw extends CI_Model
{

    function read($param)
    {
        switch ($param["method"]) {
            case "read_in":
                return $this->read_in($param);
                break;
            case "SP_AW_GET_RECEIVING_BICC_WNT_BY_INVOICE":
                return $this->SP_AW_GET_RECEIVING_BICC_WNT_BY_INVOICE($param);
                break;
            case "SP_AW_GET_BPB_LIST_WNT":
                return $this->SP_AW_GET_BPB_LIST_WNT($param);
                break;
            case "SP_AW_TRN_WNT_IN_MANUAL":
                return $this->SP_AW_TRN_WNT_IN_MANUAL($param);
                break;
            case "proses_data":
                return $this->proses_data($param);
                break;
            case "load_grid":
                return $this->load_grid($param);
                break;
            default:
                return false;
        }
    }
    function read_in($param)
    {
        $this->load->database();
        $this->db->select(" * ");
        $this->db->from("VW_AW_WNT_IN_FOR_GRID A");
        $this->db->group_by("
            A.RECEIPT_NO,
            A.RECEIPT_DATE,
            A.INVOICE_NO,
            A.PART_NO,
            A.ARTICLE_CODE,
            A.RECEIPT_QTY,
            A.BC_CODE,
            A.BC_TYPE,
            A.NOMOR_AJU,
            A.TANGGAL_AJU,
            A.NOMOR_DAFTAR,
            A.TANGGAL_DAFTAR, 
            A.POSTINGSTATUS, 
            A.VP_NO 
        ");

        $arr_field = array(
            'A.NOMOR_AJU' => 'NOMOR_AJU',
            'A.TANGGAL_AJU' => 'TANGGAL_AJU',
            'A.NOMOR_DAFTAR' => 'NOMOR_DAFTAR',
            'A.TANGGAL_DAFTAR' => 'TANGGAL_DAFTAR',
            'A.PART_NO' => 'PART_NO',
            'A.INVOICE_NO' => 'INVOICE_NO',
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

    function load_grid($param)
    {
        $this->load->database();
        $this->db->select(" * ");
        $this->db->from("AW_TRN_WNT_IN_DETAIL A");
        $this->db->where("INVOICE_NO =", $param['INVOICE_NO']);

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function receiving_select_aju($param)
    {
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

    function SP_AW_GET_RECEIVING_BICC_WNT_BY_INVOICE($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_GET_RECEIVING_BICC_WNT_BY_INVOICE
        @INVOICE_NO = ? ,
        @IDCOMPANY=?,
        @USERNAME=?,
        @SUPRESS_RESULTS=?
        ";
        $data = array(
            '@INVOICE_NO' => $param['INVOICE_NO'],
            '@IDCOMPANY' => $param['ID_COMPANY'],
            '@USERNAME' => $param['VUSERNAME'],
            '1'
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->row_array();
        $retme = array(
            //'TotalRows' => $count,
            'Rows' => $rows,
            'Debug' => $this->db->last_query(),
        );
        return json_encode($retme);
    }
    function SP_AW_GET_BPB_LIST_WNT($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_GET_BPB_LIST_WNT ";
        $result = $this->db->query($SQL_CALLSP);
        $rows = $result->result_array();
        $retme = array(
            //'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($retme);
    }

    function SP_AW_TRN_WNT_IN_MANUAL($param)
    {
        if ($param['VRECEIPT_NO'] === null || strlen($param['VRECEIPT_NO']) === 0 || empty($param['VRECEIPT_NO'])) {
            $RECEIPT_NO = NULL;
        }
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_TRN_WNT_IN_MANUAL
            @VIDCOMPANY=?,
            @VUSERNAME=?,
            @VRECEIPT_DATE=?, 
            @VINVOICE_NO=?,
            @VRECEIPT_NO=?,
            @VMODULES=?,
            @VHEADER = ?,
            @VDETAIL = ?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VRECEIPT_DATE' => $param['VRECEIPT_DATE'],
            '@VINVOICE_NO' => $param['VINVOICE_NO'],
            '@VRECEIPT_NO' => $RECEIPT_NO,
            '@VMODULES' => $param['modul'],
            '@VHEADER' => $param['VDATA_HEADER'],
            '@VDETAIL' => $param['VDATA_DETAIL'],
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }

    function proses_data($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_INV_WNT_IN_UPDATE 
            @VIDCOMPANY = ?, 
            @VUSERNAME = ?, 
            @VRECEIPT_DATE = ?,
            @VINVOICE_NO = ?, 
            @VMODULE = ?,
            @VDATA_HEADER = ?,
            @VDATA_DETAIL = ?
            ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VRECEIPT_DATE' => $param['VRECEIPT_DATE'],
            '@VINVOICE_NO' => $param['VINVOICE_NO'],
            '@VMODULE' => $param['modul'],
            '@VDATA_HEADER' => $param['VDATA_HEADER'],
            '@VDATA_DETAIL' => $param['VDATA_DETAIL'],
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        return json_encode($row);
    }
}