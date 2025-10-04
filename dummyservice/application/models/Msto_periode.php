<?php
class Msto_periode extends CI_Model {

    function read($param)
    {
        switch ($param["method"]) {
            case "read_data":
                return $this->read_data($param);
                break;
            case "read_list":
                return $this->read_list($param);
                break;
            case "read_detail":
                return $this->read_detail($param);
                break;
            case "edit":
                return $this->edit($param);
                break;
            case "save":
                return $this->save($param);
                break;
            default:
                return false;
        }
    }
    function read_data($param)
    {
        $this->load->database();
        $this->db->distinct();
        $this->db->select("
        *, STO_TYPE AS CBO_TYPE 
        ");
        $this->db->from("AW_TRN_STO_PERIODE A");

        if (array_key_exists('keywhere', $param)) {
            $keyval = json_decode($param['keywhere'], true);
            foreach ($keyval as $key => $val) {
                switch ($val['operator']) {
                    case "NOT":
                        $this->db->where($val['property'] . " <> ", $val['value']);
                        break;
                    case "SAME":
                        $this->db->where($val['property'], $val['value']);
                        break;
                    case "KECIL":
                        $this->db->where($val['property'] . '<=', $val['value']);
                        break;
                }
            }
        }

        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like($val["property"], $val['value'], 'both');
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

        $this->db->order_by("A.STO_END_DATE", "DESC");
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function save($param) {
        
        $param = json_decode($param['data'],true);
        #$vdata = ($param['data']); 
        #print_r($param); 
        #die();
        $this->load->database(); 
		
        $vdata=array("STO_PERIODE" => $param['STO_PERIODE'], 
            "STO_START_DATE"=>$param['STO_START_DATE'], 
            "STO_END_DATE"=>$param['STO_END_DATE'],
            "CREATE_USER"=>$param['VUSERNAME'],
            "UPDATE_USER"=>$param['VUSERNAME'],
            "STO_TYPE"=>$param['STO_TYPE'],
            "IS_ACTIVE"=>$param['IS_ACTIVE'],
            ) ; 
        if ($param['openMode'] != 'edit') {            
            $this->db->set('CREATE_DATE', 'getdate()', false);
			$this->db->insert("AW_TRN_STO_PERIODE", $vdata);
		}else {
            $this->db->set('UPDATE_DATE', 'getdate()', false);
			$this->db->where('STO_PERIODE', $param['STO_PERIODE']) ; 
			$this->db->update("AW_TRN_STO_PERIODE", $vdata);
		}
		
        if ($this->db->affected_rows() > 0) {
            $return = array( 
                'success' => 'true', 
                'message'=> 'Simpan data berhasil', 
            );
        }else {
            $return = array(
                'success' => 'false', 
                'message' => 'Simpan Data gagal', 
                'debug' => $this->db->last_query() ,
            );
        }
        return json_encode ($return); 

    }
    function edit($param)
    {
        $vdata = $param['data'];

        $this->load->database();
        $query = $this->db->get_where('AW_TRN_STO_PERIODE', array(
            'STO_PERIODE' => $vdata['STO_PERIODE'], 
            'STO_TYPE'=> $vdata['STO_TYPE'],
        ));
        $rows = $query->row_array();
        #print_r($rows);
        $out = array(
            'success' => 'true',
            'message' => 'Data Ditampilkan',
            'data' => $rows,
        );
        return json_encode($out);
    }

}