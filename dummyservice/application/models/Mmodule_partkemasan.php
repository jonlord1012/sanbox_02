<?php
class Mmodule_partkemasan extends CI_Model
{

    function read($param)
    {

        $this->load->database();
        $this->db->select("
        * 
            ", false);
        $this->db->from("REFERENSI_KEMASAN A");
        #$this->db->where("A.MODE_CATEGORY = 'UOM PART'");
        #$this->db->where("A.ID_COMPANY", $param['ID_COMPANY']);
        #$this->db->group_by("A.MODE_CODE");
        $arr_field = array(
            "A.KODE_KEMASAN" => 'KODE_KEMASAN',
            "A.URAIAN_KEMASAN" => 'URAIAN_KEMASAN',
            "A.KODE_BICC" => 'KODE_BICC',
            "A.KODE_WMS" => 'KODE_WMS'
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
}