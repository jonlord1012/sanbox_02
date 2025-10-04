<?php
class Mmst_pen_customer extends CI_Model {

    function read($param){
        $this->load->database();
        $this->db->select("
           *
            ",false);
        $this->db->from("AW_MST_CUSTOMERS A");

        $this->db->where("GUEST_CODE IS NOT NULL AND GUEST_CODE <> '' AND GUEST_CODE <> '-' ") ; 
        $arr_field = array(
                 'A.GUESTID'  => 'GUESTID'
            ,    'A.GUEST_NAME'  => 'GUEST_NAME'
            ,    'A.BRC_NAME'  => 'BRC_NAME'
            ,    'A.INV_NAME'  => 'INV_NAME'
            ,    'A.ADDRESS'  => 'ADDRESS'
            ,    'A.CITY'  => 'CITY'
            ,    'A.PHONE'  => 'PHONE'
            ,    'A.EMAIL'  => 'EMAIL'
            ,    'A.REGISTER_DATE'  => 'REGISTER_DATE'
            ,    'A.INFO'  => 'INFO'
            ,    'A.LAST_UPDATE'  => 'LAST_UPDATE'
            ,    'A.GUEST_TYPE'  => 'GUEST_TYPE'
            ,    'A.GUEST_CODE'  => 'GUEST_CODE'
            ,    'A.PREFS'  => 'PREFS'
            ,    'A.PRIORITY'  => 'PRIORITY'
            ,    'A.GUEST_PREFIX'  => 'GUEST_PREFIX'
            ,    'A.GUEST_INFIX'  => 'GUEST_INFIX'
            ,    'A.PIC'  => 'PIC'
            ,    'A.INV_PREFIX'  => 'INV_PREFIX'
            ,    'A.RATE_IDR'  => 'RATE_IDR'
            ,    'A.CUST_ORA'  => 'CUST_ORA'
            ,    'A.CUST_ORA2'  => 'CUST_ORA2'
            ,    'A.CUST_NAME_ORA'  => 'CUST_NAME_ORA'
            ,    'A.COUNTRY_CODE'  => 'COUNTRY_CODE'
            ,    'A.NPWP'  => 'NPWP'
            ,    'A.ALAMAT_FAKTUR'  => 'ALAMAT_FAKTUR'
        );

        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                $this->db->order_by(array_search($val['property'], $arr_field), $val['direction']);
            }
        }
        else {
            $this->db->order_by("GUEST_CODE ASC");
        }
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function create($param){
        $vdata = json_decode($param['data'],true);
        $field = array(
            'KODE_INTERNAL' => $vdata['KODE_INTERNAL'],
            'ALAMAT' => $vdata['ALAMAT'],
            'KODE_ID' => $vdata['KODE_ID'],
            'KODE_NEGARA' => $vdata['KODE_NEGARA'],
            'NAMA' => $vdata['NAMA'],
            'NPWP' => $vdata['NPWP'],
            'ID_CEISA' => $vdata['ID_CEISA'],
            'KODE_COO' => $vdata['KODE_COO'],
            'KODE_MOLTS' => $vdata['KODE_MOLTS'],
            'KODE_LP' => $vdata['KODE_LP'],
            'KODE_AW' => $vdata['KODE_AW'],
            'NIB' => $vdata['NIB'],
            'NOMOR_IJIN' => $vdata['NOMOR_IJIN'],
            'TANGGAL_IJIN' => $vdata['TANGGAL_IJIN'],
            'CREATE_USER'=>$param['VUSERNAME']
        );
        $this->load->database();
        $this->db->set('CREATE_DATE', 'getdate()', false);
        if (!$this->db->insert('referensi_pemasok', array_filter($field)))
        {   
            $out= array(
                'success'=>false,
                'message'=>'Insert Data Failed'
            );
        }else{
                $out= array(
                'success'=>'true',
                'message'=>'insert Data Success'
            );  
        }
        return json_encode($out);
    }
    function update($param){
        $vdata = json_decode($param['data'],true);
        $this->load->database();
        $field = array(
            'KODE_INTERNAL' => $vdata['KODE_INTERNAL'],
            'ALAMAT' => $vdata['ALAMAT'],
            'KODE_ID' => $vdata['KODE_ID'],
            'KODE_NEGARA' => $vdata['KODE_NEGARA'],
            'NAMA' => $vdata['NAMA'],
            'NPWP' => $vdata['NPWP'],
            'ID_CEISA' => $vdata['ID_CEISA'],
            'KODE_COO' => $vdata['KODE_COO'],
            'KODE_MOLTS' => $vdata['KODE_MOLTS'],
            'KODE_LP' => $vdata['KODE_LP'],
            'KODE_AW' => $vdata['KODE_AW'],
            'NIB' => $vdata['NIB'],
            'NOMOR_IJIN' => $vdata['NOMOR_IJIN'],
            'TANGGAL_IJIN' => $vdata['TANGGAL_IJIN'],
            'UPDATE_USER'=>$param['VUSERNAME']
        );
        $this->db->where('ID', $vdata['ID']);
        $this->db->set('UPDATE_DATE', 'getdate()', false);
        if(!$this->db->update('referensi_pemasok', $field )){
            $out= array(
                'success'=>false,
                'message'=>'Update Data Failed'
            );
        }else{
                $out= array(
                'success'=>'true',
                'message'=>'Update Data Success'
            );  
        }
        return json_encode($out);
    }
    function delete($param){
        $vdata = json_decode($param['data'],true);

        $this->load->database();
        $this->db->where('ID',$vdata);
        if(!$this->db->delete('referensi_pemasok')){
            $out= array(
                'success'=>false,
                'message'=>'Delete Data Failed'
            );
        }else{
                $out= array(
                'success'=>'true',
                'message'=>'Delete Data Success'
            );  
        }
        return json_encode($out);
        

    }
    function module_send($param,$spname){
        $this->load->database();
        $vform = $param["data"];
        $SQL_CALLSP = "EXEC ". $spname ."
        @VMETHOD=?,
        @VDATA=?
        ";
        $data = array(
            '@VMETHOD' => $param["method"], 
            '@VDATA' => json_encode($param["data"])
        );

        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();
        
        return json_encode($row);
    }
    function edit($param){
        $vdata = $param['data'];

        $this->load->database();
        $query = $this->db->get_where('referensi_pemasok',array(
            'ID'=>$vdata['ID']
        ));
        $rows = $query->row_array();
        $out = array(
            'success'=>'true',
            'message'=>'Data Ditampilkan',
            'data'=>$rows
        );
       return json_encode($out);
    }
    
    
    
}