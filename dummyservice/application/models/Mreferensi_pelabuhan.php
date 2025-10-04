<?php
class Mreferensi_pelabuhan extends CI_Model {

    function read($param){
        $this->load->database();
        $this->db->select("
        KODE_KANTOR, KODE_PELABUHAN, URAIAN_PELABUHAN
            ",false);
        $this->db->from("referensi_pelabuhan");

        $arr_field = array(

            'KODE_KANTOR' => 'KODE_KANTOR',
            'KODE_PELABUHAN' => 'KODE_PELABUHAN',
            'URAIAN_PELABUHAN' => 'URAIAN_PELABUHAN',
        );

        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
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

}