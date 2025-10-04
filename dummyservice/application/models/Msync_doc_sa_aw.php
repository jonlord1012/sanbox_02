<?php
class Msync_doc_sa_aw extends CI_Model
{
    function read($param)
    {
        switch ($param["method"]) {
            case "read_listinvoice":
                return $this->read_listinvoice($param);
                break;
            case "read_data":
                return $this->read_data($param);
                break;
            case "read_period":
                return $this->read_period($param);
                break;
            case "read_sp_container":
                return $this->read_sp_container($param);
                break;
            case "read_sp_invoice":
                return $this->read_sp_invoice($param);
                break;
            case "read_sp_sa":
                return $this->read_sp_sa($param);
                break;
            case "read_doc_sa_list":
                return $this->read_doc_sa_list($param);
                break;
            case "read_invoice_items":
                return $this->read_invoice_items($param);
                break;
            default:
                return false;
        }
    }
    function read_period()
    {
        $this->load->database();
        $SQL = "
        WITH MonthYear AS
            (
            SELECT 0 AS num
            UNION ALL
            SELECT num + 1 FROM MonthYear
            WHERE num < 11
            )
        SELECT format(CONVERT(DATE,DATEADD(MONTH,num,'2024')), 'yyyy-MM') AS period from MonthYear where num < (month(getdate()))";
        $query = $this->db->query($SQL);
        $rows = $query->result_array();
        return json_encode($rows);
    }
    function read_draft_bc($param)
    {
        $this->load->database();
        $SQL = "
            select * from a_matrix where MODE_CATEGORY = 'DRAFT_DOKUMEN_SA' and ID_COMPANY='AW'
        ";
        $query = $this->db->query($SQL);
        $rows = $query->result_array();
        return json_encode($rows);
    }
    function read_data($param)
    {
        $this->load->database();
        $this->db->select("
            A.*
        ");
        $this->db->from("upload_sa_header_aw A");

        switch ($param["cbo_filterkey"]) {
            case "1":
                $this->db->where("A.BC_TYPE IS NULL");
                break;
            case "2":
                $this->db->where("A.NOMOR_AJU like '%DRAFT%'");
                break;
            default:
                break;
        }

        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like($val["property"], $val['value'], 'both');
            }
        }

        //$tempdb = clone $this->db;
        $count = $this->db->count_all_results('', FALSE);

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
        //$count= $query->count_all_results();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function read_doc_sa_list($param)
    {
        $this->load->database();
        $this->db->select('DELIVERY_NO , DELIVERY_DATE, CODE_CUSTOMER AS CUSTOMER_CODE, SUM(DELIVERY_QTY) AS TOTAL_ITEM, GUEST_NAME AS CUSTOMER_NAME');
        $this->db->from('wh_fg_delivery_aw');
        $this->db->join('AW_CUSTOMERS', 'wh_fg_delivery_aw.CODE_CUSTOMER = AW_CUSTOMERS.GUEST_CODE', 'left');

        $this->db->group_by('DELIVERY_NO, DELIVERY_DATE, CODE_CUSTOMER, GUEST_NAME');

        $this->db->order_by('delivery_date', 'desc');


        $arr_field = array(
            'DELIVERY_NO' => 'DELIVERY_NO',
            'DELIVERY_DATE' => 'DELIVERY_DATE',
            'CODE_CUSTOMER' => 'CUSTOMER_CODE',
            'GUEST_NAME' => 'CUSTOMER_NAME',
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

    function read_invoice_items($param)
    {
        $this->load->database();
        $query = "EXEC SP_GET_INVOICE_AW
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VHEADER=?,
        @VMODULE=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VHEADER' => $param['vheader'],
            '@VMODULE' => $param['vmodule']
        );

        $result = $this->db->query($query, $data);
        if ($result->num_rows() > 1) {
            $row = $result->result_array();
        } else {

            switch ($param['vmodule']) {
                case "show_invoice":
                    $row = $result->result_array();
                    break;
                default:
                    $row = $result->row_array();
            }
        }



        return json_encode($row);
    }
    function read_listinvoice($param)
    {
        $this->load->database();
        $query = "EXEC SP_AW_SA_INVOICE_LIST
        @VMONTH_YEAR=?,
        @VMODE=?,
        @VUSERNAME=?,
        @VCOMPANY_ID=?
        ";
        $data = array(
            '@VHEADER' => $param['VMONTH_YEAR'],
            '@VMODULE' => $param['VMODE'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VCOMPANY_ID' => $param['ID_COMPANY'],
        );

        $result = $this->db->query($query, $data);
        if ($result->num_rows() > 1) {
            $row = $result->result_array();
        } else {
            switch ($param['vmodule']) {
                case "show_invoice":
                    $row = $result->result_array();
                    break;
                default:
                    $row = $result->row_array();
            }
        }
        return json_encode($row);
    }
}