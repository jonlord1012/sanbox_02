<?php
class Msync_doc_aw_tne extends CI_Model
{

    function read($param)
    {
        switch ($param["method"]) {
            case "read_data":
                return $this->read_data($param);
                break;
            case "read_log":
                return $this->read_log($param);
                break;
            case "header_sync":
                return $this->read_header($param);
                break;
            case "read_original":
                return $this->read_original($param);
                break;
            case "read_dokumenpabean_header":
                return $this->read_dokumenpabean_header($param);
                break;
            case "read_dokumenpabean_detail":
                return $this->read_dokumenpabean_detail($param);
                break;
            case "read_dokumenpabean_lampiran":
                return $this->read_dokumenpabean_lampiran($param);
                break;
            case "read_dokumenpabean_kontainer":
                return $this->read_dokumenpabean_kontainer($param);
                break;
            case "read_dokumenpabean_kemasan":
                return $this->read_dokumenpabean_kemasan($param);
                break;
            case "read_dokumenpabean_jaminan":
                return $this->read_dokumenpabean_jaminan($param);
                break;
            case "read_dokumenpabean_tarif":
                return $this->read_dokumenpabean_tarif($param);
                break;
            case "read_dokumenpabean_pungutan":
                return $this->read_dokumenpabean_pungutan($param);
                break;
            //kebutuhan tracing pabean            
            case "mapping_listitem":
                return $this->mapping_listitem($param);
                break;
            case "read_invoice_mapping_itempart":
                return $this->read_invoice_mapping_itempart($param);
                break;

            case "read_invoice_mapping_supplier":
                return $this->read_invoice_mapping_supplier($param);
                break;

            case "read_mappingdata_supplier":
                return $this->read_mappingdata_supplier($param);
                break;
            case "read_mappingdata_part":
                return $this->read_mappingdata_part($param);
                break;
            case "read_draft_supplier":
                return $this->read_draft_supplier($param);
                break;
            case "read_draft_selectinvoice":
                return $this->read_draft_selectinvoice($param);
                break;
            case "read_receivingdata_detail":
                return $this->read_receivingdata_detail($param);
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
            A.VENDOR,
            A.INVOICE_NO,
            A.PO_NUMBER, 
            FORMAT(A.INVOICE_DATE,'yyyy-MM-dd')AS INVOICE_DATE,
            A.BC_TYPE,
            A.NOMOR_AJU,
            FORMAT(A.TANGGAL_AJU,'yyyy-MM-dd') as TANGGAL_AJU,
            A.NOMOR_DAFTAR,
            FORMAT(A.TANGGAL_DAFTAR,'yyyy-MM-dd') as TANGGAL_DAFTAR,
            A.MAPP_SUPPLIER,
            MAX(B.NAMA) as NAMA
        ");
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");
        /*$this->db->from("upload_" . $param['module'] . '_detail A');*/
        $this->db->join("referensi_pemasok B", "A.MAPP_SUPPLIER = B.KODE_INTERNAL", "left");
        $this->db->where("A.INVOICE_NO IS NOT NULL AND A.BC_TYPE IS NOT NULL AND A.BC_TYPE IN ('23', '40', '27', '20')");

        switch ($param["cbo_filterkey"]) {
            case "1":
                $this->db->where("A.MAPP_SUPPLIER IS NULL");
                break;
            case "2":
                $this->db->where("A.MAPP_PARTNO IS NULL");
                break;
            case "3":
                $this->db->where("A.NOMOR_AJU IS NULL");
                break;
            case "4":
                $this->db->where("A.NOMOR_AJU IS NOT NULL");
                $this->db->where("A.INVOICE_NO NOT IN (SELECT C.INVOICE_NO FROM AW_TRN_TNE_IN_DETAIL C group by C.INVOICE_NO) ");
                break;
            case "5":
                $this->db->where("A.BC_TYPE='23'");
                break;
            case "6":
                $this->db->where("A.BC_TYPE='23 Kurir'");
                break;
            case "7":
                $this->db->where("A.BC_TYPE='20 Kurir'");
                break;
            case "8":
                $this->db->where("A.BC_TYPE='40'");
                break;
            case "9":
                $this->db->where("A.BC_TYPE IN ('27', '271')");
                break;
            case "10":
                $this->db->where("A.NOMOR_AJU like '%DRAFT%'");
                break;
            default:
                break;
        }
        $this->db->group_by("
            A.VENDOR,
            A.INVOICE_NO,
            A.INVOICE_DATE,
            A.BC_TYPE,
            A.NOMOR_AJU,
            A.TANGGAL_AJU,
            A.NOMOR_DAFTAR,
            A.TANGGAL_DAFTAR,
            A.MAPP_SUPPLIER,
            A.PO_NUMBER
        ");

        $arr_field = array(
            'A.VENDOR' => 'VENDOR',
            'A.INVOICE_NO' => 'INVOICE_NO',
            'A.PO_NUMBER' => 'PO_NUMBER',
            "FORMAT(A.INVOICE_DATE,'yyyy-MM-dd')" => 'INVOICE_DATE',
            'A.MAPP_SUPPLIER' => 'MAPP_SUPPLIER',
            'A.BC_TYPE' => 'BC_TYPE',
            'A.NOMOR_AJU' => 'NOMOR_AJU',
            "FORMAT(A.TANGGAL_AJU,'yyyy-MM-dd')" => 'TANGGAL_AJU',
            'A.NOMOR_DAFTAR' => 'NOMOR_DAFTAR',
            "FORMAT(A.TANGGAL_DAFTAR,'yyyy-MM-dd')" => 'TANGGAL_DAFTAR',
            'B.NAMA' => 'NAMA',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        //$tempdb = clone $this->db;
        $count = $this->db->count_all_results('', FALSE);

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                $this->db->order_by($val["property"], $val['direction']);
            }
        } else {
            $this->db->order_by("FORMAT(A.INVOICE_DATE,'yyyy-MM-dd') desc ");
        }

        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        //$count= $query->count_all_results();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows,
            'Debug' => $this->db->last_query(),
        );
        return json_encode($data);
    }
    function read_original($param)
    {
        $this->load->database();
        $this->db->select("
                VENDOR
                , VENDOR_NAME
                , INVOICE_NO
                , INVOICE_DATE
                , FAKTUR_NO
                , FAKTUR_DATE
                , GR_NUMBER
                , GR_DATE
                , GR_SUPPLIERNO
                , GR_SUPPLIER_DATE
                , PO_NUMBER
                , PO_DATE
                , SUPPLIER_LOT_NO
                , PART_CODE
                , PART_NUMBER
                , PART_UNIT
                , QTY AS GR_QTY
                , HARGA
                , CURRENCY
                , NDPBM
                , CARA_BAYAR
                , CIF
                , NETTO
                , BRUTO 
                , JENIS_KEMASAN
                , JUMLAH_KEMASAN
                , ARTICLE_CODE
                , BC_CODE 
                , RECEIVE_CONVERTION 
                , RECEIVE_UOM
        ");
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");
        $this->db->where("A.INVOICE_NO", $param['INVOICE_NO']);

        $arr_field = array(
            'A.VENDOR' => 'VENDOR',
            'A.INVOICE_NO' => 'INVOICE_NO',
            'A.PO_NUMBER' => 'PO_NUMBER',
            "FORMAT(A.INVOICE_DATE,'yyyy-MM-dd')" => 'INVOICE_DATE',
            'A.MAPP_SUPPLIER' => 'MAPP_SUPPLIER',
            'A.BC_TYPE' => 'BC_TYPE',
            'A.NOMOR_AJU' => 'NOMOR_AJU',
            "FORMAT(A.TANGGAL_AJU,'yyyy-MM-dd')" => 'TANGGAL_AJU',
            'A.NOMOR_DAFTAR' => 'NOMOR_DAFTAR',
            "FORMAT(A.TANGGAL_DAFTAR,'yyyy-MM-dd')" => 'TANGGAL_DAFTAR',
            'A.PART_NUMBER' => 'PART_NUMBER',
            'A.PART_NAME' => 'PART_NAME'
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
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function sync_file($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_GET_DRAFT_BC_BICC_TNE @VLIMIT=100, @VUSERNAME='" . $param['VUSERNAME'] . "', @VID_COMPANY='" . $param['ID_COMPANY'] . "' ";

        $result = $this->db->query($SQL_CALLSP);
        $row = $result->row_array();

        return json_encode($row);
    }

    function read_header($param)
    {
        $this->load->database();
        $this->db->select("
                *
        ");
        $this->db->from("upload_" . $param['module'] . '_header');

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

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function sync_cancel($param)
    {
        $vdata = $param["data"];
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_UPLOAD_CANCELFILE
        @VMODULE=?,
        @VDATA=?, 
        @VVENDOR = ?
        ";
        $data = array(
            '@VMODULE' => $param['module'],
            '@VDATA' => $param['VDATA'],
            '@VVENDOR' => $param['VVENDOR'],
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }
    function mapping_invoice($param)
    {
        switch ($param["module"]) {
            case "aw":
                return $this->mapping_SPCALL($param, "SP_AW_SELECT_INVOICE_TNE");
                break;
            default:
                return false;
        }
    }
    function mapping_SPCALL($param, $spname)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC " . $spname . "
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VDATA=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VDATA' => $param['invoice_data']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }
    function mapping_listitem($param)
    {
        $this->load->database();
        $this->db->select("
            A.INVOICE_NO,
            A.INVOICE_DATE,
            A.PART_CODE,
            A.PART_NAME,
            B.PART_NO,
            B.PART_NAME,
            B.PART_DESCRIPTION,
            B.PART_UOM,
            C.NOMOR_HS,
            C.TARIF_BM,
            C.TARIF_CUKAI,
            C.TARIF_PPH,
            C.TARIF_PPN,
            C.TARIF_PPNBM
        ");
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");
        $this->db->join(" mst_part_aw B", " on A.MAPP_PARTNO = B.PART_NO", "left");
        $this->db->join(" mst_part_hs C", " on B.PART_NO = C.PART_NO AND B.ID_COMPANY = C.ID_COMPANY", "left");
        $this->db->where("
        A.MAPP_SUPPLIER is NULL ");
        if ($param['ID_COMPANY'] !== "ALL") {
            $this->db->where("A.ID_COMPANY", $param['ID_COMPANY']);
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

        $this->db->order_by("A.ITEM_NUMBER", "ASC");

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
    function mapping_item_otomatis($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_MAPPING_ITEM_AUTO_TNE
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VMODULE=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VMODULE' => $param['module']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }/*
    function mapping_invoice_draft($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_MAPPING_SAVE_INVOICE_DRAFT_AW
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VBLNO=?,
        @VBLDATE=?,
        @VINVOICE=?,
        @VSUPPLIERNO=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VBLNO' => $param['blno'],
            '@VBLDATE' => $param['bldate'],
            '@VINVOICE' => $param['invoice'],
            '@VSUPPLIERNO' => $param['supplierno']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }*/
    function sync_nomoraju($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_SYNC_AJU_AW
        @VIDCOMPANY=?,
        @VUSERNAME=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }
    function read_invoice_mapping_supplier($param)
    {
        $this->load->database();
        $this->db->select("
            A.VENDOR,
            A.INVOICE_NO,
            A.INVOICE_DATE
        ");
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");
        $this->db->where("
        A.MAPP_SUPPLIER is NULL OR
        A.MAPP_SUPPLIER =''
        ");

        $this->db->group_by("
            A.VENDOR,
            A.INVOICE_NO,
            A.INVOICE_DATE
        ");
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

        $query = $this->db->get();
        $rows = $query->result_array();
        //$count= $query->count_all_results();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function sync_automapping_supplier($param)
    {
        $this->load->database();
        $this->db->simple_query("
                UPDATE 
                AW_DRAFT_BICC_DETAIL_TNE
                SET 
                AW_DRAFT_BICC_DETAIL_TNE.MAPP_SUPPLIER = B.MAPP_SUPPLIER
                FROM 
                AW_DRAFT_BICC_DETAIL_TNE A
                LEFT JOIN 
                (
                    SELECT VENDOR,MAPP_SUPPLIER FROM AW_DRAFT_BICC_DETAIL_TNE A
                    WHERE
                    A.VENDOR IN (
                    SELECT 
                    A.VENDOR
                        FROM AW_DRAFT_BICC_DETAIL_TNE A
                    WHERE
                    A.MAPP_SUPPLIER is NULL OR
                    A.MAPP_SUPPLIER =''
                    GROUP BY
                    A.VENDOR ) 
                    AND A.MAPP_SUPPLIER is NOT NULL 
                    AND A.MAPP_SUPPLIER <>''
                    GROUP BY
                    VENDOR,MAPP_SUPPLIER
                ) B
                    ON A.VENDOR = B.VENDOR
                WHERE 
                A.MAPP_SUPPLIER is NULL OR
                A.MAPP_SUPPLIER =''
        ");

        $data = array(
            'success' => 'true',
            'message' => 'Auto Mapping Supplier Selesai'
        );
        return json_encode($data);
    }

    function sync_manualmapping_supplier($param)
    {
        $this->load->database();
        $this->db->simple_query("
                update AW_DRAFT_BICC_DETAIL_TNE set
                mapp_supplier='" . $param['KODE_INTERNAL'] . "'
                where
                VENDOR='" . $param['VENDOR'] . "' AND 
                (MAPP_SUPPLIER IS NULL OR MAPP_SUPPLIER='')
        ");
        $data = array(
            'success' => 'true',
            'message' => 'Manual Mapping Supplier Selesai'
        );
        return json_encode($data);
    }
    function read_invoice_mapping_itempart($param)
    {
        $this->load->database();
        $this->db->select("
            MAX(A.VENDOR) as VENDOR,
            MAX(A.INVOICE_NO) as INVOICE_NO,
            A.PART_CODE ,
            A.PART_NUMBER ,
            A.PART_UNIT 
        ");
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");
        $this->db->where("
            (A.MAPP_PARTNO is NULL OR
            A.MAPP_PARTNO ='')
        ");

        $this->db->group_by("
            A.PART_CODE,
            A.PART_NUMBER,
            A.PART_UNIT
        ");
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
        $query = $this->db->get();

        /*print $this->db->last_query();
        exit();*/
        $rows = $query->result_array();
        //$count= $query->count_all_results();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function sync_manualmapping_itempart($param)
    {
        $this->load->database();
        $this->db->simple_query("
                update AW_DRAFT_BICC_DETAIL_TNE set
                MAPP_PARTNO='" . $param['PART_NO'] . "'
                where
                PART_CODE='" . $param['PART_CODE'] . "' AND 
                (MAPP_PARTNO IS NULL OR MAPP_PARTNO='')
        ");
        $data = array(
            'success' => 'true',
            'message' => 'Manual Mapping Item/Part Material Selesai'
        );
        return json_encode($data);
    }
    function sync_automapping_itempart($param)
    {
        $this->load->database();
        $this->db->simple_query("
                UPDATE 
                    AW_DRAFT_BICC_DETAIL_TNE
                SET 
                    AW_DRAFT_BICC_DETAIL_TNE.MAPP_PARTNO = B.PART_NO
                FROM 
                    AW_DRAFT_BICC_DETAIL_TNE A
                LEFT JOIN
                    AW_MST_PART B 
                        on 
                        A.PART_CODE = B.PART_NO AND PART_NAME = PART_NUMBER 
                WHERE 
                    (A.MAPP_PARTNO ='' OR A.MAPP_PARTNO is NULL)
                    AND 
                    (B.PART_NAME <> '' OR B.PART_NAME IS NOT NULL )
        ");

        $data = array(
            'success' => 'true',
            'message' => 'Auto Mapping ITEM Selesai'
        );
        return json_encode($data);
    }
    function sync_get_from_ceisa($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_SYNC_BCIN_FROM_CEISA
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VMODULE=?,
        @VINVOICE_NO=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VMODULE' => $param['module'],
            '@VINVOICE_NO' => $param['INVOICE_NO']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }
    function read_dokumenpabean_header($param)
    {

        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("tr_bc_header A");

        $this->db->where("
        A.NOMOR_AJU= (select TOP 1 NOMOR_AJU from AW_DRAFT_BICC_DETAIL_TNE where INVOICE_NO='" . $param['INVOICE_NO'] . "')
        ");

        $query = $this->db->get();
        $rows = $query->row_array();

        $data = array();
        if ($query->num_rows() > 0) {
            foreach ($rows as $x => $val) {
                $data[] = array(
                    'FIELDNAME' => $x,
                    'VALUENAME' => $val
                );
            }
        }

        return json_encode($data);
    }
    function read_dokumenpabean_detail($param)
    {
        $this->load->database();
        $this->db->select("
        A.*
        ");
        $this->db->from("tr_bc_detail A");
        $this->db->where("
        A.EDS_NOMOR_AJU = (

                select TOP 1 A.NOMOR_AJU from AW_DRAFT_BICC_DETAIL_TNE A where A.INVOICE_NO='" . $param['INVOICE_NO'] . "' AND NOMOR_AJU IS NOT NULL group by A.NOMOR_AJU 


        )
        ");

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
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_dokumenpabean_lampiran($param)
    {
        $this->load->database();
        $this->db->select("
        A.*, B.URAIAN_DOKUMEN
        ");
        $this->db->from("tr_bc_dokumen A");
        $this->db->join("referensi_dokumen B", "A.KODE_JENIS_DOKUMEN=B.KODE_DOKUMEN", "LEFT");
        /* $this->db->where("
        A.ID_HEADER = (
            Select TOP 1 ID_HEADER_ORI from tr_bc_header 
            where 
            NOMOR_AJU IN (
                select A.NOMOR_AJU from AW_DRAFT_BICC_DETAIL A where A.INVOICE_NO='" . $param['INVOICE_NO'] . "' group by A.NOMOR_AJU 
            )
            group by 
            ID_HEADER_ORI

        )
        ");
        */
        $this->db->where("NOMOR_DOKUMEN = '" . $param['INVOICE_NO'] . "'");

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
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_dokumenpabean_kontainer($param)
    {
        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("tr_bc_kontainer A");

        $this->db->where("
        A.ID_HEADER = (
            Select TOP 1 ID_HEADER_ORI from tr_bc_header 
            where 
            NOMOR_AJU IN (
                select A.NOMOR_AJU from AW_DRAFT_BICC_DETAIL_TNE A where A.INVOICE_NO='" . $param['INVOICE_NO'] . "' group by A.NOMOR_AJU 
            )
            group by 
            ID_HEADER_ORI

        )
        ");

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_dokumenpabean_kemasan($param)
    {
        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("tr_bc_kemasan A");

        $this->db->where("
        A.ID_HEADER = (
            Select TOP 1 ID_HEADER_ORI from tr_bc_header 
            where 
            NOMOR_AJU IN (
                select A.NOMOR_AJU from AW_DRAFT_BICC_DETAIL_TNE A where A.INVOICE_NO='" . $param['INVOICE_NO'] . "' group by A.NOMOR_AJU 
            )
            group by 
            ID_HEADER_ORI

        )
        ");

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_dokumenpabean_jaminan($param)
    {
        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("tr_bc_jaminan A");

        $this->db->where("
        A.ID_HEADER = (
            Select TOP 1 ID_HEADER_ORI from tr_bc_header 
            where 
            NOMOR_AJU IN (
                select A.NOMOR_AJU from AW_DRAFT_BICC_DETAIL_TNE A where A.INVOICE_NO='" . $param['INVOICE_NO'] . "' group by A.NOMOR_AJU 
            )
            group by 
            ID_HEADER_ORI

        )
        ");

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_dokumenpabean_tarif($param)
    {
        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("tr_bc_barang_tarif A");
        $this->db->where("
        A.EDS_NOMOR_AJU = '" . $param['NOMORAJU'] . "'
        ");

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function read_dokumenpabean_pungutan($param)
    {
        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("tr_bc_pungutan A");

        $this->db->where("
        A.EDS_NOMOR_AJU = '" . $param['NOMORAJU'] . "'
        ");

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_mappingdata_supplier($param)
    {
        $this->load->database();
        $this->db->select("
        A.VENDOR,
        A.INVOICE_NO,
        A.INVOICE_DATE,
        B.KODE_INTERNAL,
        B.NAMA,
        B.ALAMAT,
        B.NPWP,
        B.KODE_NEGARA,
        B.KODE_COO,
        B.KODE_MOLTS,
        B.KODE_LP
        ");
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");
        $this->db->join("referensi_pemasok B ", "A.MAPP_SUPPLIER = B.KODE_INTERNAL", "left");
        $this->db->where("A.INVOICE_NO", $param['INVOICE_NO']);
        $this->db->group_by("
            A.VENDOR,
            A.INVOICE_NO,
            A.INVOICE_DATE,
            B.KODE_INTERNAL,
            B.NAMA,
            B.ALAMAT,
            B.NPWP,
            B.KODE_NEGARA,
            B.KODE_COO,
            B.KODE_MOLTS,
            B.KODE_LP
        ");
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
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function read_mappingdata_part($param)
    {
        $this->load->database();
        $this->db->select("
        A.PART_CODE AS ITEM_NUMBER,
        A.PART_NUMBER AS DESCRIPTION,
        A.QTY AS ARRIV_PLAN_NUMBER,
        A.PART_UNIT AS UOM,
        A.HARGA AS PRICE,
        A.NETTO,
        B.PART_NO,
        B.PART_GROUP,
        B.PART_CATEGORY,
        B.PART_TYPE,
        B.PART_NAME,
        B.PART_DESCRIPTION,
        B.PART_UOM,
        C.NOMOR_HS,
        C.TARIF_BM,
        C.TARIF_CUKAI,
        C.TARIF_PPH,
        C.TARIF_PPN,
        C.TARIF_PPNBM
        ");
        //$this->db->from("upload_" . $param['module'] . '_detail A');
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");
        $this->db->join("AW_MST_WEAR_N_TEAR B ", "A.MAPP_PARTNO = B.PART_NO", "left");
        $this->db->join("referensi_pos_tarif C ", "B.NOMOR_HS = C.NOMOR_HS", "left");
        $this->db->where("A.INVOICE_NO", $param['INVOICE_NO']);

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

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        $tempdb = '';
        return json_encode($data);
    }

    function read_draft_supplier($param)
    {
        $this->load->database();
        $this->db->select("
            A.VENDOR,
            ISNULL(A.MAPP_SUPPLIER,'#######################################') AS MAPP_SUPPLIER,
            ISNULL(B.NAMA, '#######################################') AS NAMA,
            ISNULL(B.ALAMAT, '#######################################') AS ALAMAT,
            ISNULL(B.KODE_NEGARA, '#######################################') AS KODE_NEGARA,
            ISNULL(C.URAIAN_NEGARA, '#######################################') AS URAIAN_NEGARA,
            B.NPWP
        ");
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");
        $this->db->join("referensi_pemasok B", "A.MAPP_SUPPLIER = B.KODE_INTERNAL", "left");
        $this->db->join("referensi_negara C", "B.KODE_NEGARA = C.KODE_NEGARA", "left");
        $this->db->where("
            A.NOMOR_DAFTAR IS NULL
        ");

        $this->db->group_by("
            A.VENDOR,
            A.MAPP_SUPPLIER,
            B.NAMA,
            B.ALAMAT,
            B.KODE_NEGARA,
            C.URAIAN_NEGARA,
            B.NPWP
        ");
        $arr_field = array(
            'A.VENDOR' => 'VENDOR',
            'A.MAPP_SUPPLIER' => 'MAPP_SUPPLIER',
            'B.NAMA' => 'NAMA',
            'B.ALAMAT' => 'ALAMAT',
            'B.KODE_NEGARA' => 'KODE_NEGARA',
            'C.URAIAN_NEGARA' => 'URAIAN_NEGARA',
            'B.NPWP' => 'NPWP',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        /*if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
            }        
        }*/


        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                $this->db->order_by($val["property"], $val['direction']);
            }
        }
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        //$count= $query->count_all_results();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_draft_selectinvoice($param)
    {
        $this->load->database();
        $this->db->distinct();
        $this->db->select("
            A.INVOICE_NO,
            A.INVOICE_DATE,
            A.CURRENCY AS CURRENT_MONEY,
            MAX(A.CARA_BAYAR) AS CARA_BAYAR,
            '' AS BL_NO,
            '' AS BL_DATE, 
            A.NO_ORI AS NO_KED
        ");
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");
        $this->db->where("
            A.NOMOR_DAFTAR IS NULL AND 
            A.MAPP_SUPPLIER='" . $param['KODE_INTERNAL'] . "' AND  
            A.BC_TYPE='" . $param['BC_TYPE'] . "' AND 
            A.INVOICE_NO NOT IN (SELECT DISTINCT [NOMOR DOKUMEN] FROM _FROM_PORTAL40_DOKUMEN)
        ");

        $this->db->group_by("
            A.INVOICE_NO,
            A.INVOICE_DATE,
            A.CURRENCY,            
            A.NO_ORI
        ");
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
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        //$count= $query->count_all_results();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function SP_AW_TRN_SEARCH_INVOICE_TNE($param)
    {

        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_TRN_SEARCH_INVOICE_TNE
        @INVOICE_NO=?
        ";
        $data = array(
            '@INVOICE_NO' => $param['INVOICE_NO'],
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();
        return json_encode($row);
    }

    function SP_AW_DRAFT_SELECT_INVOICE_TNE($param)
    {

        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_DRAFT_SELECT_INVOICE_TNE
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VINVOICE=?,
        @VVENDOR=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VINVOICE' => $param['invoice'],
            '@VDATA' => $param['vendor']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }

    function proses_save_dokumen_draft($param)
    {
        $this->load->database();
        if ($param['BCTYPE'] == '40') {
            $SQL_CALLSP =   'EXEC SP_AW_CREATE_BICC_40_WNT';
        }

        if ($param['BCTYPE'] == '23') {
            $SQL_CALLSP =   'EXEC SP_AW_CREATE_BICC_23_WNT';
        }
        $SQL_CALLSP = $SQL_CALLSP . "  
        @VMETHOD=?,
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VHEADER=?,
        @VDOCUMENTS=?
        ";
        $data = array(
            '@VMETHOD' => $param['METHOD'],
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VHEADER' => $param['header'],
            '@VDOCUMENTS' => $param['dokumen'],
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        return json_encode($row);
    }

    function read_receivingdata_detail($param)
    {
        $this->load->database();
        $this->db->select("
                *    
        ");
        $this->db->from("AW_TRN_RM_IN_DETAIL A");
        $this->db->where("A.INVOICE_NO", $param['INVOICE_NO']);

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
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function read_log($param)
    {
        $this->load->database();
        $this->db->select("
                *    
        ");
        $this->db->from("AW_DRAFT_BICC_DETAIL_TNE A");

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
        } else {
            $this->db->order_by("A.INVOICE_DATE DESC");
        }
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
}