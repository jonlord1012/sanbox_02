<?php
class Matemp_dokumen extends CI_Model
{
    public function __construct()
    {

        parent::__construct();
        // $this->db->_protect_identifiers = FALSE;


    }
    function read($param)
    {
        switch ($param["method"]) {
            case "process_edit":
                return $this->process_edit($param);
                break;
            case "read_pengangkut":
                return $this->read_pengangkut($param);
                break;
            case "read_kontainer":
                return $this->read_kontainer($param);
                break;
            case "read_kemasan":
                return $this->read_kemasan($param);
                break;
            case "read_entitas":
                return $this->read_entitas($param);
                break;
            case "read_jaminan":
                return $this->read_jaminan($param);
                break;
            case "read_dokumen":
                return $this->read_dokumen($param);
                break;
            case "read_pungutan":
                return $this->read_pungutan($param);
                break;
            case "read_dokumen_barang":
                return $this->read_dokumen_barang($param);
                break;
            case "read_dokumen_barang_tarif":
                return $this->read_dokumen_barang_tarif($param);
            case "list_cara_bayar":
                return $this->list_cara_bayar($param);
                break;
            case "list_kode_dokumen":
                return $this->list_kode_dokumen($param);
                break;
            case "list_bendera":
                return $this->list_bendera($param);
                break;
            case "list_jenis_kontainer":
                return $this->list_jenis_kontainer($param);
                break;
            case "list_tipe_kontainer":
                return $this->list_tipe_kontainer($param);
                break;
            case "list_kemasan":
                return $this->list_kemasan($param);
                break;
            case "list_jenis_jaminan":
                return $this->list_jenis_jaminan($param);
                break;
            default:
                return false;
        }
    }
    function process_edit($param)
    {
        $vdata = json_decode($param['vheader'], true);
        $this->load->database();
        $SPNAME = "SP_MODUL_GENERATE_PAB_EDIT";
        if ($vdata['TABLE_NAME'] == 'PAB_HEADER') {
            $SPNAME = "SP_MODUL_GENERATE_PAB_EDIT";
        } else {
            $SPNAME = "SP_MODUL_GENERATE_PAB_EDIT";
        }


        #$SQL_CALLSP = "EXEC SP_MODUL_" . $vdata['MODE_SOURCE'] . "_" . $vdata['KODE_DOKUMEN_PABEAN'] . "_EDIT
        $SQL_CALLSP = $SPNAME . " 
        @VUSERNAME=?,
        @VMODULE=?,
        @VHEADER=?,
        @VDATA=?
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VMODULE' => $param['module'],
            '@VHEADER' => $param['vheader'] ?? '[]',
            '@VDATA' => $param['vdata'] ?? '[]'
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_pengangkut($param)
    {
        $vdata = json_decode($param['vdata'], true);
        $this->load->database();
        $SQL = "
            SELECT * FROM PAB_PENGANGKUT where 
            EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' order by SERIPENGANGKUT
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_kontainer($param)
    {
        $vdata = json_decode($param['vdata'], true);
        $this->load->database();
        $SQL = "
            SELECT * FROM PAB_KONTAINER where 
            EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' ORDER BY SERIKONTAINER
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_kemasan($param)
    {
        $vdata = json_decode($param['vdata'], true);
        $this->load->database();
        $SQL = "
            SELECT * FROM PAB_KEMASAN where 
            EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' ORDER BY SERIKEMASAN 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_jaminan($param)
    {
        $vdata = json_decode($param['vdata'], true);
        $this->load->database();
        $SQL = "
            SELECT * FROM PAB_JAMINAN where 
            EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_entitas($param)
    {
        $vdata = json_decode($param['vdata'], true);
        $this->load->database();
        $SQL = "
            SELECT * FROM PAB_ENTITAS where 
            EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' ORDER BY SERIENTITAS
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_dokumen($param)
    {
        $vdata = json_decode($param['vdata'], true);
        $this->load->database();
        $SQL = "
            SELECT * FROM PAB_DOKUMEN where 
            EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_pungutan($param)
    {
        $vdata = json_decode($param['vdata'], true);
        $this->load->database();
        $SQL = "
            SELECT * FROM PAB_PUNGUTAN where 
            EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_dokumen_barang($param)
    {
        $vdata = json_decode($param['vdata'], true);
        $this->load->database();
        $SQL = "
                SELECT 
                *
                FROM PAB_BARANG where 
                EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' ORDER BY SERIBARANG 
            ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_dokumen_barang_tarif($param)
    {
        $vdata = json_decode($param['vdata'], true);
        $this->load->database();
        $SQL = "
                SELECT * FROM PAB_BARANG_TARIF where 
                EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' 
                order by SERIBARANG;
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();
        if (count($rows) < 1) {

            $this->load->database();
            $SQL = "
                SELECT * FROM VW_TR_BC_BARANG_TARIF where 
                EDS_NOMOR_AJU='" . $vdata['NOMOR_AJU'] . "' 
                order by SERI_BARANG;
        ";

            $result = $this->db->query($SQL);
            $rows = $result->result_array();
        }

        return json_encode($rows);
    }
    function list_cara_bayar($param)
    {
        $this->load->database();
        $SQL = "
            SELECT * FROM referensi_harga 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function list_kode_dokumen($param)
    {
        $this->load->database();
        $SQL = "
            SELECT * FROM referensi_dokumen 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function list_bendera($param)
    {
        $this->load->database();
        $SQL = "
            SELECT * FROM referensi_negara 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function list_jenis_kontainer($param)
    {
        $this->load->database();
        $SQL = "
            SELECT * FROM referensi_jenis_kontainer 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function list_tipe_kontainer($param)
    {
        $this->load->database();
        $SQL = "
            SELECT * FROM referensi_tipe_kontainer 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function list_kemasan($param)
    {
        $this->load->database();
        $SQL = "
            SELECT * FROM referensi_kemasan 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function list_jenis_jaminan($param)
    {
        $this->load->database();
        $SQL = "
            SELECT * FROM referensi_jenis_jaminan 
        ";

        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }

    function send_to_portal_out($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_MODUL_GENERATE_PAB_EDIT
        @VUSERNAME=?,
        @VMODULE=?,
        @VHEADER=?,
        @VDATA=?
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VMODULE' => 'SEND_PORTAL',
            '@VHEADER' => $param['vheader'] ?? '[]',
            '@VDATA' => $param['vdata'] ?? '[]'
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function send_to_portal($param)
    {
        #print_r($param); die("here db");
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_FORMAT_JSON_AW_" . $param['BCTYPE'] . "
        @VNOMOR_AJU=?
        ";
        $data = array(
            '@VNOMOR_AJU' => $param['NOMOR_AJU'],
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->row_array();
        #print($SQL_CALLSP);
        #die();
        #return(json_encode($rows['Declaration'], JSON_PRETTY_PRINT));
        #return $rows ; 
        $myRet = new stdClass();
        $myRet->Declaration = json_decode($rows['Declaration']);


        return ($myRet->Declaration);
    }
    function check_json($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_FORMAT_JSON_AW_" . $param['BCTYPE'] . "
        @VNOMOR_AJU=?
        ";
        $data = array(
            '@VNOMOR_AJU' => $param['NOMOR_AJU'],
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->row_array();
        $hasil = array(
            'success' => 'true',
            'data' => $rows,
            'message' => 'Data json ditampilkan'
        );
        return json_encode($hasil);
    }
}