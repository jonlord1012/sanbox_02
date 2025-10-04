<?php
class Mbcin_262 extends CI_Model {
    function read($param){
        switch ($param["method"]) {
            case "read_data":
                return $this->read_data($param);
                break;
            case "process_edit":
                return $this->process_edit($param);
                break;
            case "read_dokumen_barang":
                return $this->read_dokumen_barang($param);
                break;
            case "read_dokumen_barang_tarif":
                return $this->read_dokumen_barang_tarif($param);
                break;
            default:
                return false;
        }
    }
    function process_edit($param){
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_COO_BC262_EDIT
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VMODULE=?,
        @VNOMORAJU=?,
        @VHEADER=?,
        @VENTITAS=?,
        @VDOKUMEN=?,
        @VPENGANGKUT=?,
        @VKEMASAN=?,
        @VKONTAINER=?,
        @VBARANG=?,
        @VPUNGUTAN=?,
        @VJAMINAN=?,
        @VBAHANBAKU=?,
        @VBAHANBAKUTARIF=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'], 
            '@VUSERNAME' => $param['VUSERNAME'], 
            '@VMODULE' => $param['module'], 
            '@VNOMORAJU' => $param['VNOMORAJU'], 
            '@VHEADER' => $param['VHEADER'], 
            '@VENTITAS' => $param['VENTITAS'], 
            '@VDOKUMEN' => $param['VDOKUMEN'], 
            '@VPENGANGKUT' => $param['VPENGANGKUT'], 
            '@VKEMASAN' => $param['VKEMASAN'], 
            '@VKONTAINER' => $param['VKONTAINER'], 
            '@VBARANG' => $param['VBARANG'], 
            '@VPUNGUTAN' => $param['VPUNGUTAN'],
            '@VJAMINAN' => $param['VJAMINAN'],
            '@VBAHANBAKU' => $param['VBAHANBAKU'],
            '@VBAHANBAKUTARIF' => $param['VBAHANBAKUTARIF']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->result_array();

        return json_encode($rows); 

    }
    function read_data($param){
        $this->load->database();
        $this->db->select("
        A.*
        ",false);
        $this->db->from("tr_bc_header A");
        $this->db->where(" A.KODE_DOKUMEN_PABEAN='262' " );
        
        if ($param['ID_COMPANY']=='ALL') {
            $this->db->where( " A.ID_COMPANY IS NOT NULL ");
        }else if (!$param['ID_COMPANY']=='') {
            $this->db->where(" A.ID_COMPANY = '" . $param['ID_COMPANY'] . "'
            ");
        }
        
        switch ($param["cbo_filterkey"]) {
            case "1":
                $this->db->where("A.NOMOR_AJU like '%DRAFT%'");
                break;
            case "2":
                $this->db->where("A.KODE_STATUS<>'80'");
                break;
            default:
                break;
        }
        if (array_key_exists('keywhere', $param)) {
            $keyval = json_decode($param['keywhere'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->where($val['property'],$val['value']);
            }
        }
        $arr_field = array(
            
            'A.KODE_DOKUMEN_PABEAN'=>'KODE_DOKUMEN_PABEAN',
            'A.NAMA_PEMASOK'=>'NAMA_PEMASOK',
            'A.NOMOR_AJU'=>'NOMOR_AJU',
            'B.NOMOR_DOKUMEN'=>'NOMOR_DOKUMEN',
            'B.TANGGAL_DOKUMEN'=>'TANGGAL_DOKUMEN',
            'A.TANGGAL_AJU'=>'TANGGAL_AJU',
            'A.NOMOR_DAFTAR'=>'NOMOR_DAFTAR',
            'A.TANGGAL_DAFTAR'=>'TANGGAL_DAFTAR',
            'A.MODE_SOURCE'=>'MODE_SOURCE',
            'A.ID_COMPANY'=>'ID_COMPANY',
            'A.KODE_STATUS'=>'KODE_STATUS',
            'A.CIF'=>'CIF',
            'A.CIF_RUPIAH'=>'CIF_RUPIAH',
            'A.HARGA_INVOICE'=>'HARGA_INVOICE',
            'A.FOB'=>'FOB',
            'C.URAIAN_STATUS'=>'URAIAN_STATUS',
            'D.NOMOR_DOKUMEN'=>'NOMOR_BL', 
            'C.URAIAN_STATUS'=>'URAIAN_STATUS',
            'A.CIF'=>'CIF',
            'A.CIF_RUPIAH'=>'CIF_RUPIAH',
            'A.FOB'=>'FOB',
            'A.CREATE_DATE'=>'CREATE_DATE',
            'A.CREATE_USER'=>'CREATE_USER',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->like(array_search($val['property'],$arr_field),$val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'],$param['start']);
        }
        
        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->order_by(array_search($val['property'],$arr_field), $val['direction']);
            }
        }
        $this->db->order_by("A.CREATE_DATE DESC");
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
        );
        return json_encode($data );
    }
    function read_dokumen_barang($param){
        $this->load->database();
        $SQL = "
                SELECT * FROM tr_bc_detail where 
                EDS_NOMOR_AJU='".$param['NOMOR_AJU']."' 
                ORDER BY SERI_BARANG
        ";
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows); 
    }
    function read_dokumen_barang_tarif($param){
        $this->load->database();
        $SQL = "
                SELECT * FROM tr_bc_barang_tarif where 
                EDS_NOMOR_AJU='".$param['NOMOR_AJU']."' AND 
                SERI_BARANG=" . $param['SERI_BARANG'] ." 
                order by SERI_BARANG;
        ";
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
}