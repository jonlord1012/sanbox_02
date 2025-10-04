<?php
class Mbcin_40 extends CI_Model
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
            default:
                return false;
        }
    }
    function process_edit($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_MODUL_BICC_40_EDIT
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
    function fix_data($param) {
        $this->load->database();
        
        /*
        $this->db->select("
        A.*,B.NOMOR_DOKUMEN,C.NAMAENTITAS
        ", false);
        $this->db->from("tr_bc_header A");
        $this->db->join("tr_bc_dokumen B", "A.NOMOR_AJU = B.EDS_NOMOR_AJU ", "left");
        $this->db->join("tr_bc_entitas C", "A.NOMOR_AJU = C.EDS_NOMOR_AJU ", "left");
        $this->db->where(" 
        A.KODE_DOKUMEN_PABEAN='27' AND 
        B.KODE_JENIS_DOKUMEN='380' AND C.NAMAENTITAS IS NULL 
         ");

         */
        /*
        $this->db->distinct();
        $this->db->select(" A.NOMORAJU, a.KODEDOKUMEN", false); 
        $this->db->from("DBIT_HEADER A");
        $this->db->join("DBIT_ENTITAS B", "A.NOMORAJU = B.NOMORAJU ", "left");
        $this->db->where(" B.NAMAENTITAS IS NULL AND A.KODEDOKUMEN='40' or A.FLAG_MODE ='ERROR' ") ;
        $this->db->order_by( "A.KODEDOKUMEN DESC");
        $this->db->limit("155","0");
        */
        $SQL = "SELECT top 100 A.NOMORAJU, A.KODEDOKUMEN FROM DBIT_HEADER A WHERE  A.NOMORAJU = '00004101061820240531500223' ORDER BY A.KODEDOKUMEN DESC "; 
        $result = $this->db->query($SQL);
        #$query = $this->db->get();
        $rows = $result->result_array();
        return $rows ; 
    }
    function read_data($param)
    {
        $this->load->database();
        $this->db->distinct();
	$this->db->select(" * " ) ; 
	$this->db->from("VW_FOR_GRID_BC_IN A" ) ; 
/*        
$this->db->select("
            A.POSTINGSTATUS, 
            A.ID_COMPANY, 
            A.MODE_SOURCE, 
            A.KODE_DOKUMEN_PABEAN, 
            
            A.KODE_VALUTA,
            A.NILAIBARANG, 
            A.CIF, 
            A.CIF_RUPIAH,
            A.NOMOR_AJU, 
            A.TANGGAL_AJU, 
            A.NOMOR_DAFTAR, 
            A.TANGGAL_DAFTAR, 
            A.CREATE_DATE, 
            A.CREATE_USER,
            B.NOMOR_DOKUMEN,
            C.NAMAENTITAS 
	  D.`NOMOR AJU` AS FROM_AJU
        ", false);
        $this->db->from("tr_bc_header A");
        $this->db->join("tr_bc_dokumen B", "A.NOMOR_AJU = B.EDS_NOMOR_AJU ", "left");
        $this->db->join("tr_bc_entitas C", "A.NOMOR_AJU = C.EDS_NOMOR_AJU AND C.SERIENTITAS='3' ", "left");
        $this->db->join("_FROM_PORTAL40_HEADER D", "A.NOMOR_AJU = D.`NOMOR AJU`, "left");
	*/

        $this->db->where(" A.KODE_DOKUMEN_PABEAN='40'");

        if ($param['ID_COMPANY'] == 'ALL') {
            $this->db->where(" A.ID_COMPANY IS NOT NULL ");
        } else if (!$param['ID_COMPANY'] == '') {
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
            $keyval = json_decode($param['keywhere'], true);
            foreach ($keyval as $key => $val) {
                $this->db->where($val['property'], $val['value']);
            }
        }
        $arr_field = array(

            'A.POSTINGSTATUS' => 'POSTINGSTATUS',
            'A.KODE_DOKUMEN_PABEAN' => 'KODE_DOKUMEN_PABEAN',
            'A.NAMA_PEMASOK' => 'NAMA_PEMASOK',
            'A.NOMOR_AJU' => 'NOMOR_AJU',
            'A.NOMOR_DOKUMEN' => 'NOMOR_DOKUMEN',
            'A.TANGGAL_DOKUMEN' => 'TANGGAL_DOKUMEN',
            'A.TANGGAL_AJU' => 'TANGGAL_AJU',
            'A.NOMOR_DAFTAR' => 'NOMOR_DAFTAR',
            'A.TANGGAL_DAFTAR' => 'TANGGAL_DAFTAR',
            'A.MODE_SOURCE' => 'MODE_SOURCE',
            'A.ID_COMPANY' => 'ID_COMPANY',
            'A.KODE_STATUS' => 'KODE_STATUS',
            'A.CIF' => 'CIF',
            'A.CIF_RUPIAH' => 'CIF_RUPIAH',
            'A.HARGA_INVOICE' => 'HARGA_INVOICE',
            'A.FOB' => 'FOB',
            'A.URAIAN_STATUS' => 'URAIAN_STATUS',
            'A.CREATE_DATE' => 'CREATE_DATE',
            'A.CREATE_USER' => 'CREATE_USER',
            'A.NAMAENTITAS' => 'NAMAENTITAS',
            'A.DOK_FILES' => 'DOK_FILES',
	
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
            $this->db->order_by("A.CREATE_DATE DESC");
        }
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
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
                CIF_RUPIAH as CIFRUPIAH,
                DISKON,
                '' as FLAG4TAHUN,
                FOB,
                FREIGHT,
                HARGAEKSPOR,
                HARGA_PENYERAHAN as HARGAPENYERAHAN,
                HARGAPEROLEHAN,
                HARGA_SATUAN as HARGASATUAN,
                ISIPERKEMASAN,
                JUMLAH_KEMASAN as JUMLAHKEMASAN,
                '' as JUMLAHREALISASI,
                JUMLAH_SATUAN as JUMLAHSATUAN,
                '' AS KODEASALBAHANBAKU,
                KODE_ASAL_BARANG as KODEASALBARANG,
                KODE_BARANG as KODEBARANG,
                '' as KODEDOKASAL,
                KODEDOKUMEN,
                KODE_GUNA as KODEGUNABARANG,
                KODE_KEMASAN as KODEJENISKEMASAN,
                KATEGORI_BARANG as KODEKATEGORIBARANG,
                KONDISI_BARANG as KODEKONDISIBARANG,
                KODE_NEGARA_ASAL as KODENEGARAASAL,
                KODE_PERHITUNGAN as KODEPERHITUNGAN,
                KODE_SATUAN as KODESATUANBARANG,
                MERK,
                NDPBM,
                NETTO,
                HARGA_INVOICE as NILAIBARANG,
                0 as NILAIJASA,
                0 as NILAITAMBAH,
                EDS_NOMOR_AJU as NOMORAJU,
                POS_TARIF as POSTARIF,
                SERI_BARANG SERIBARANG,
                SPESIFIKASI_LAIN as SPESIFIKASILAIN,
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
                FROM tr_bc_detail where 
                EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' 
                ORDER BY SERI_BARANG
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
                JUMLAH_SATUAN as JUMLAHSATUAN,
                '' as KODEASALBAHANBAKU,
                KODE_FASILITAS as KODEFASILITASTARIF,
                JENIS_TARIF as KODEJENISPUNGUTAN,
                KODE_TARIF as KODEJENISTARIF,
                KODE_SATUAN as KODESATUANBARANG,
                NILAI_BAYAR as NILAIBAYAR,
                NILAI_FASILITAS as NILAIFASILITAS,
                NILAI_SUDAH_DILUNASI as NILAISUDAHDILUNASI,
                '' as SERIBAHANBAKU,
                SERI_BARANG as SERIBARANG,
                TARIF,
                TARIF_FASILITAS as TARIFFASILITAS,
                '' as BARANGTRANSID,
                EDS_NOMOR_AJU,
                '' as EDS_SA_NO,
                '' as EDS_ID_HEADER,
                ID_COMPANY,
                INVOICE_NO

                FROM tr_bc_barang_tarif where 
                EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' AND 
                SERI_BARANG=" . $param['SERIBARANG'] . " 
                
        ";
        if (isset($param['INVOICE_NO'])  && $param['INVOICE_NO'] != '' ) 
        {
            $SQL = $SQL . 
            " AND INVOICE_NO='" . $param['INVOICE_NO'] . "'
            order by SERI_BARANG; "  ; 
        }
        else 
        {
            $SQL = $SQL . 
            " 
            order by SERI_BARANG;" ;
        }
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);
    }
    function process_sendportal($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_MODUL_SENDPORTAL_40
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VMODULE=?,
        @VNOMORAJU=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VMODULE' => $param['module'],
            '@VNOMORAJU' => $param['VNOMORAJU']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->result_array();

        return json_encode($rows);
    }
}
