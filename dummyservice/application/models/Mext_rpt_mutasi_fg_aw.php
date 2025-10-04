<?php
class Mext_rpt_mutasi_fg_aw extends CI_Model
{

    function read($param)
    {
        switch ($param["method"]) {
            case "read_to_grid":
                return $this->read_to_grid($param);
                break;
            case "export_to_xls":
                return $this->export_to_xls($param);
                break;
            case "export_to_pdf":
                return $this->export_to_pdf($param);
                break;
            default:
                return false;
        }
    }



    function read_to_grid($param)
    {
        $this->load->database();
        $this->db->select("
*
        ");
        $this->db->from("
            VW_AW_RPT_MUTASI_FG A
        ");
        $this->db->where("
            (A.DATE_IN BETWEEN '" . $param['VFROMDATE'] . "' AND  '" . $param['VTODATE'] . "' 
            OR
            A.DATE_OUT BETWEEN '" . $param['VFROMDATE'] . "' AND '" . $param['VTODATE']   . " ' ) 

        ");
        $arr_field = array(
            'A.ARTICLE_CODE' => 'ARTICLE_CODE',
            'A.FG_NAME' => 'FG_NAME',
            'A.FG_GROUP' => 'FG_GROUP',
            'A.FG_MPQ' => 'FG_MPQ',
            'A.FG_HS_CODE' => 'FG_HS_CODE',
            'A.DATE_IN' => 'DATE_IN',
            'A.DATE_OUT' => 'DATE_OUT',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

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
        #print($this->db->last_query()) ;
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
}