<?php
class Mbcout_27 extends CI_Model
{
    function read($param)
    {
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
            case "read_dokumen_bahan_baku":
                return $this->read_dokumen_bahan_baku($param);
                break;
            default:
                return false;
        }
    }
    function process_edit($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_BC_OUT_EDIT_DOKUMEN 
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
        @VBARANGTARIF=?,
        @VPUNGUTAN=?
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
            '@VBARANGTARIF' => $param['VBARANGTARIF'],
            '@VPUNGUTAN' => $param['VPUNGUTAN']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_data($param)
    {
        $this->load->database();
        $this->db->distinct();
        $this->db->select("
            A.POSTINGSTATUS AS KODE_STATUS, 
            A.ID_COMPANY, 
            ISNULL(A.MODE_SOURCE, 'PAB') AS MODE_SOURCE,
            A.KODEDOKUMEN AS KODE_DOKUMEN, 
            A.KODEDOKUMEN AS KODE_DOKUMEN_PABEAN, 

            A.KODEVALUTA,
            A.NDPBM,
            A.NILAIBARANG AS NILAI_BARANG, 
            A.CIF, 
            A.KODEVALUTA AS KODE_VALUTA, 
            A.EDS_NOMOR_AJU AS NOMOR_AJU, 
            A.TANGGALAJU AS TANGGAL_AJU, 
            A.NOMORDAFTAR AS NOMOR_DAFTAR, 
            A.TANGGALDAFTAR AS TANGGAL_DAFTAR,
            A.CREATE_DATE, 
            A.CREATE_USER,
            B.NOMORDOKUMEN AS NOMOR_DOKUMEN,
            B.TANGGALDOKUMEN AS TANGGAL_DOKUMEN,
            C.NAMAENTITAS AS NAMAENTITAS,

            A.HARGAPENYERAHAN AS CIF_RUPIAH,
            A.HARGAPENYERAHAN AS HARGA_INVOICE,
            A.FOB, 
            A.EDS_ID_HEADER
    
        ", false);

        $this->db->from("PAB_HEADER A");
        $this->db->join("PAB_DOKUMEN B", "A.EDS_NOMOR_AJU= B.EDS_NOMOR_AJU ", "left");
        $this->db->join("PAB_ENTITAS C", "A.EDS_NOMOR_AJU= C.EDS_NOMOR_AJU", "left");
        $this->db->where(" 
        A.KODEDOKUMEN='27'  
        AND B.KODEDOKUMEN='380'
        AND C.KODEENTITAS = '8'
        AND  ( A.NAMATTD LIKE '%ARIEF%'  or  A.NAMATTD LIKE '%RIPTO%'  )
        and C.NAMAENTITAS IS NOT NULL 
        ");

        if ($param['ID_COMPANY'] == 'ALL') {
            $this->db->where(" A.ID_COMPANY IS NOT NULL ");
        } else if (!$param['ID_COMPANY'] == '') {
            $this->db->where(" A.ID_COMPANY = '" . $param['ID_COMPANY'] . "'
            ");
        }

        switch ($param["cbo_filterkey"]) {
            case "1":
                $this->db->where("A.NOMORAJU like '%DRAFT%'");
                break;
            case "2":
                $this->db->where("A.KODESTATUS<>'80'");
                break;
            default:
                break;
        }
        if (array_key_exists('keywhere', $param)) {
            $keyval = json_decode($param['keywhere'], true);
            foreach ($keyval as $key => $val) {
                $this->db->where($val['property'], $val['value']);
            }
        }
        $arr_field = array(

            'A.POSTINGSTATUS' => 'KODE_STATUS',
            'A.KODEDOKUMEN' => 'KODE_DOKUMEN',
            'A.EDS_NOMOR_AJU' => 'NOMOR_AJU',
            'B.NOMORDOKUMEN' => 'NOMOR_DOKUMEN',
            'B.TANGGALDOKUMEN' => 'TANGGAL_DOKUMEN',
            'A.TANGGALAJU' => 'TANGGAL_AJU',
            'A.NOMORDAFTAR' => 'NOMOR_DAFTAR',
            'A.TANGGALDAFTAR' => 'TANGGAL_DAFTAR',
            'A.MODE_SOURCE' => 'MODE_SOURCE',
            'A.ID_COMPANY' => 'ID_COMPANY',
            'A.KODESTATUS' => 'KODE_STATUS',
            'A.CIF' => 'CIF',
            'A.FOB' => 'FOB',
            'C.URAIAN_STATUS' => 'URAIAN_STATUS',
            'A.CREATE_DATE' => 'CREATE_DATE',
            'A.CREATE_USER' => 'CREATE_USER',
            'C.NAMAENTITAS' => 'NAMAENTITAS',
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
        } else {
            $this->db->order_by("A.TANGGALAJU DESC, A.CREATE_DATE DESC");
        }
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function proses_cancel_dokumen($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_BC_IN_CANCEL_DOKUMEN
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VNOMOR_AJU=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VNOMOR_AJU' => $param['NOMOR_AJU']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }
    function proses_edit_dokumen($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_BC_OUT_EDIT_DOKUMEN
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VNOMOR_AJU=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VNOMOR_AJU' => $param['NOMOR_AJU']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }
    function proses_edit_item_dokumen($param)
    {
        $this->load->database();
        $this->db->select("
                A.*
            ", false);
        $this->db->from("tr_bc_detail A");
        $this->db->where("
        A.ID_HEADER = (select TOP 1 ID_HEADER_ORI from tr_bc_header where NOMOR_AJU='" . $param['NOMOR_AJU'] . "') AND
        A.SERI_BARANG = '" . $param['SERI_BARANG'] . "'
        ");
        $query = $this->db->get();
        $rows = $query->row_array();
        $data = array(
            'success' => 'true',
            'data' => $rows
        );
        return json_encode($data);
    }
    function read_dokumen_barang($param)
    {
        $this->load->database();
        $SQL = "
                SELECT 
                ID,
                '' as IDBARANG,
                ASURANSI,
                BRUTO,
                CIF,
                 CIFRUPIAH,
                DISKON,
                '' as FLAG4TAHUN,
                FOB,
                FREIGHT,
                HARGAEKSPOR,
                HARGAPENYERAHAN,
                HARGAPEROLEHAN,
                HARGASATUAN,
                ISIPERKEMASAN,
                JUMLAHKEMASAN,
                '' as JUMLAHREALISASI,
                JUMLAHSATUAN,
                '' AS KODEASALBAHANBAKU,
                KODEASALBARANG,
                KODEBARANG,
                '' as KODEDOKASAL,
                KODEDOKUMEN,
                 KODEGUNABARANG,
                 KODEJENISKEMASAN,
                 KODEKATEGORIBARANG,
                 KODEKONDISIBARANG,
                 KODENEGARAASAL,
                 KODEPERHITUNGAN,
                 KODESATUANBARANG,
                MERK,
                NDPBM,
                NETTO,
                 NILAIBARANG,
                0 as NILAIJASA,
                0 as NILAITAMBAH,
                EDS_NOMOR_AJU as NOMORAJU,
                 POSTARIF,
                 SERIBARANG,
                SPESIFIKASILAIN as SPESIFIKASILAIN,
                TIPE,
                0 as UANGMUKA,
                UKURAN,
                URAIAN,
                VOLUME,
                0 as HARGAPATOKAN,
                '' as KODEDAERAHASAL,
                '' as NILAIDANASAWIT,
                '' as BARANGTRANSID,
                INVOICE_NO,
                INVOICE_DATE
                FROM PAB_BARANG where 
                EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' 
                ORDER BY SERIBARANG
        ";
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function read_dokumen_barang_tarif($param)
    {
        $this->load->database();
        $SQL = "
                SELECT
                ID,
                '' as JUMLAHKEMASAN,
                JUMLAHSATUAN as JUMLAHSATUAN,
                '' as KODEASALBAHANBAKU,
                 KODEFASILITASTARIF,
                KODEJENISPUNGUTAN,
                KODEJENISTARIF,
                 KODESATUANBARANG,
                NILAIBAYAR as NILAIBAYAR,
                NILAIFASILITAS as NILAIFASILITAS,
                NILAISUDAHDILUNASI as NILAISUDAHDILUNASI,
                '' as SERIBAHANBAKU,
                SERIBARANG as SERIBARANG,
                TARIF,
                TARIFFASILITAS as TARIFFASILITAS,
                '' as BARANGTRANSID,
                EDS_NOMOR_AJU,
                '' as EDS_SA_NO,
                '' as EDS_ID_HEADER,
                ID_COMPANY,
                INVOICE_NO

                FROM PAB_BARANG_TARIF where 
                EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' AND 
                SERIBARANG=" . $param['SERIBARANG'] . " 
                
        ";
        if (isset($param['INVOICE_NO'])  && $param['INVOICE_NO'] != '') {
            $SQL = $SQL .
                " AND INVOICE_NO='" . $param['INVOICE_NO'] . "'
            order by SERIBARANG; ";
        } else {
            $SQL = $SQL .
                " 
            order by SERIBARANG;";
        }
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }

    function read_dokumen_bahan_baku($param)
    {
        $this->load->database();
        $this->db->distinct();
        $this->db->select(" * ");
        $this->db->from('PAB_BAHAN_BAKU');
        $this->db->where("EDS_NOMOR_AJU = '" . $param['NOMOR_AJU'] . "' AND SERIBARANG=" . $param['SERIBARANG'] . " ");
        $this->db->order_by('SERIBARANG');
        /*
        $SQL = "
                SELECT
                ID,
                '' as JUMLAHKEMASAN,
                JUMLAHSATUAN as JUMLAHSATUAN,
                '' as KODEASALBAHANBAKU,
                 KODEFASILITASTARIF,
                KODEJENISPUNGUTAN,
                KODEJENISTARIF,
                 KODESATUANBARANG,
                NILAIBAYAR as NILAIBAYAR,
                NILAIFASILITAS as NILAIFASILITAS,
                NILAISUDAHDILUNASI as NILAISUDAHDILUNASI,
                '' as SERIBAHANBAKU,
                SERIBARANG as SERIBARANG,
                TARIF,
                TARIFFASILITAS as TARIFFASILITAS,
                '' as BARANGTRANSID,
                EDS_NOMOR_AJU,
                '' as EDS_SA_NO,
                '' as EDS_ID_HEADER,
                ID_COMPANY,
                INVOICE_NO

                FROM PAB_BARANG_TARIF where 
                EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' AND 
                SERIBARANG=" . $param['SERIBARANG'] . " 
                
        ";
        if (isset($param['INVOICE_NO'])  && $param['INVOICE_NO'] != '' ) 
        {
            $SQL = $SQL . 
            " AND INVOICE_NO='" . $param['INVOICE_NO'] . "'
            order by SERIBARANG; "  ; 
        }
        else 
        {
            $SQL = $SQL . 
            " 
            order by SERIBARANG;" ;
        }
        */

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
}