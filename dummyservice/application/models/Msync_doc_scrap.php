<?php
class Msync_doc_scrap extends CI_Model {

    function read($param){
        switch ($param["method"]) {
            case "read_draft_bc":
                return $this->read_draft_bc($param);
                break;
            case "read_data":
                return $this->read_data($param);
                break;
            case "read_invoice_mapping_supplier":
                return $this->read_invoice_mapping_supplier($param);
                break;
                
            default:
              return false;
          }
    }
    function read_draft_bc($param){
        $this->load->database();
        $SQL = "
            select * from a_matrix where MODE_CATEGORY = 'DRAFT_DOKUMEN_SCRAP'
        ";
        $query= $this->db->query($SQL);
        $rows=$query->result_array();
        return json_encode($rows );
    }
    function read_data($param){
        $this->load->database();
        $this->db->select("
            A.VENDOR,
            A.INVOICE_NO,
            A.GR_NUMBER,
            A.GR_SUPPLIERNO,
            FORMAT(A.GR_DATE,'yyyy-MM-dd') as GR_DATE,
            FORMAT(A.INVOICE_DATE,'yyyy-MM-dd') as INVOICE_DATE,
            A.BC_TYPE,
            A.NOMOR_AJU,
            FORMAT(A.TANGGAL_AJU,'yyyy-MM-dd') as TANGGAL_AJU,
            A.NOMOR_DAFTAR,
            FORMAT(A.TANGGAL_DAFTAR,'yyyy-MM-dd') as TANGGAL_DAFTAR,
            A.MAPP_SUPPLIER,
            B.NAMA
        ");
        $this->db->from("upload_lp_detail A");
        $this->db->join("referensi_pemasok B","A.MAPP_SUPPLIER = B.KODE_INTERNAL","left");
        
        switch ($param["cbo_filterkey"]) {
            case "1":
                $this->db->where("A.MAPP_SUPPLIER IS NULL");
                break;
            case "2":
                $this->db->where("A.MAPP_PARTNO IS NULL");
                break;
            case "3":
                $this->db->where("A.BC_TYPE IS NULL");
                break;
            case "4":
                $this->db->where("A.NOMOR_AJU IS NOT NULL");
                $this->db->where("A.INVOICE_NO NOT IN (SELECT C.INVOICE_NO FROM wh_inv_mat_detail C group by C.INVOICE_NO) ");
                break;
            default:
                break;
          }


        $this->db->group_by("
            A.VENDOR,
            A.INVOICE_NO,
            A.INVOICE_DATE,
            A.GR_NUMBER,
            A.GR_SUPPLIERNO,
            A.GR_DATE,
            A.BC_TYPE,
            A.NOMOR_AJU,
            A.TANGGAL_AJU,
            A.NOMOR_DAFTAR,
            A.TANGGAL_DAFTAR,
            A.MAPP_SUPPLIER,
            B.NAMA
        ");
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
            }        
        }

        //$tempdb = clone $this->db;
        $count= $this->db->count_all_results('', FALSE);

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
        //$count= $query->count_all_results();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }

}