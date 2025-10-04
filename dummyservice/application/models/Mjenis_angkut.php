<?php
class Mjenis_angkut extends CI_Model {
    function read($param){
        switch ($param["method"]) {
            case "read_data":
                return $this->read_data($param);
                break;
            default:
              return false;
          }
    }
    function read_data($param){

        $this->load->database();
        $this->db->select("
        KODE_CARA_ANGKUT,
        URAIAN_CARA_ANGKUT,
        CONCAT(KODE_CARA_ANGKUT,' - ',URAIAN_CARA_ANGKUT) as COMBO
            ",false);
        $this->db->from("referensi_cara_angkut");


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

    
}