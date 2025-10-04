<?php
class Msync_doc_out_aw extends CI_Model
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
            case "read_original":
                return $this->read_original($param);
                break;
            case "read_dokumenpabean_header_out":
                return $this->read_dokumenpabean_header($param);
                break;
            case "read_dokumenpabean_detail_out":
                return $this->read_dokumenpabean_detail($param);
                break;
            case "read_dokumenpabean_lampiran_out":
                return $this->read_dokumenpabean_lampiran($param);
                break;
            case "read_dokumenpabean_entitas_out":
                return $this->read_dokumenpabean_entitas_out($param);
                break;
            case "read_dokumenpabean_kontainer_out":
                return $this->read_dokumenpabean_kontainer($param);
                break;
            case "read_dokumenpabean_kemasan_out":
                return $this->read_dokumenpabean_kemasan($param);
                break;
            case "read_dokumenpabean_jaminan_out":
                return $this->read_dokumenpabean_jaminan($param);
                break;
            case "read_dokumenpabean_tarif_out":
                return $this->read_dokumenpabean_tarif($param);
                break;
            case "read_dokumenpabean_bahan_baku":
                return $this->read_dokumenpabean_bahan_baku($param);
                break;


            case "view_invoice_wms":
                return $this->view_invoice_wms($param);
                break;
            case "read_packing_list":
                return $this->read_packing_list($param);
                break;
            case "read_packing_list_header":
                return $this->read_packing_list_header($param);
                break;
            case "sync_file_sa":
                return $this->sync_file_sa($param);
                break;

            case "sync_file":
                return $this->sync_file($param);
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

            case "read_draft_customer":
                return $this->read_draft_customer($param);
                break;
            case "read_draft_selectinvoice":
                return $this->read_draft_selectinvoice($param);
                break;

            case "get_exbc_per_lot":
                return $this->get_exbc_per_lot($param);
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
                A.MAPPED_CUSTOMER 
                , A.SA_NO 
                , A.SA_DATE 
                , A.INVOICE_NO
                , A.INVOICE_DATE 
                , A.BC_TYPE 
                , A.NOMOR_AJU 
                , A.TANGGAL_AJU 
                , A.NOMOR_DAFTAR 
                , A.TANGGAL_DAFTAR 
                , A.REMARK AS KETERANGAN 
                , A.FLAG01 AS STATUS  
                , A.CUST_CODE
                , A.CUST_NAME
                , CASE WHEN A.IS_KIRIMBALIK =1 THEN 'YES' ELSE 'NO' END  
                AS IS_KIRIMBALIK
        ");
        $this->db->from("AW_DRAFT_SA A");
        $this->db->where("A.INVOICE_DATE > '2024-12-31'  ");

        switch ($param["cbo_filterkey"]) {
            case "1":
                $this->db->where("A.MAPPED_CUSTOMER IS NULL");
                #$param['limit']= '20'; 
                #$param['start']='0';
                break;
            case "2":
                $this->db->where("A.MAPPED_GOODS IS NULL");
                #$param['limit']= '20'; 
                #$param['start']='0';
                break;
            case "3":
                $this->db->where("A.BC_TYPE IS NULL");
                #$param['limit']= '20'; 
                #$param['start']='0';
                break;
            default:
                break;
        }

        /*
        $this->db->group_by("
              A.MAPPED_CUSTOMER
            , A.SA_NO 
            , A.SA_DATE 
            , A.INVOICE_NO
            , A.INVOICE_DATE 
            , A.BC_TYPE 
            , A.NOMOR_AJU 
            , A.TANGGAL_AJU 
            , A.NOMOR_DAFTAR 
            , A.TANGGAL_DAFTAR 
            , A.REMARK 
            , A.FLAG01 
            , A.CUST_CODE
            , A.CUST_NAME
            , A.IS_KIRIMBALIK
        ");*/

        $arr_field = array(
            'A.MAPPED_CUSTOMER' => 'MAPPED_CUSTOMER',
            'A.SA_NO' => 'SA_NO',
            'A.SA_DATE' => 'SA_DATE',
            'A.INVOICE_NO' => 'INVOICE_NO',
            'A.INVOICE_DATE' => 'INVOICE_DATE',
            'A.BC_TYPE' => 'BC_TYPE',
            'A.NOMOR_AJU' => 'NOMOR_AJU',
            'A.TANGGAL_AJU' => 'TANGGAL_AJU',
            'A.NOMOR_DAFTAR'  => 'NOMOR_DAFTAR',
            'A.TANGGAL_DAFTAR' => 'TANGGAL_DAFTAR',
            'A.IS_KIRIMBALIK' => 'IS_KIRIMBALIK',
            'A.FLAG01' => 'FLAG01',
            'A.CUST_NAME' => 'CUST_NAME'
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
            $this->db->order_by("a.SA_DATE DESC, A.SA_NO ASC");
        }
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }


        $query = $this->db->get();
        $rows = $query->result_array();
        # print_r ($rows );
        //$count= $query->count_all_results();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows,
            'debug' => $this->db->last_query(),
        );
        return json_encode($data);
    }
    function read_original($param)
    {
        $this->load->database();
        $this->db->select("
                *        
        ");
        $this->db->from("AW_DRAFT_SA A");
        $this->db->where("A.SA_NO", $param['SA_NO']);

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
                LOG_STATUS,
                LOG_FILENAME,
                LOG_DESCRIPTION,
                FORMAT(LOG_DATE,'yyyy-MM-dd HH:mm:ss') as LOG_DATE,
                LOG_USER
        ");
        $this->db->from("upload_log A");
        $this->db->where("A.LOG_MODULE", $param['module']);
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
                $this->db->like($val["property"], $val['value'], 'both');
            }
        }

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
                $this->db->order_by($val["property"], $val['direction']);
            }
        }
        $this->db->order_by("A.LOG_DATE", "DESC");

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
    function sync_file_sa($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_TRN_GET_INVOICE_ONE NULL, 'PROCESS', '" . $param['VUSERNAME'] . "' , '" . $param['ID_COMPANY'] . "' , '" . $param['SANO'] . "' ; ";
        #        EXEC SP_AW_TRN_GET_INVOICE '', 'PROCESS', 'ROOT', 'AW' 
        $result = $this->db->query($SQL_CALLSP);
        $row = $result->row_array();

        return json_encode($row);
    }
    function sync_file($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_TRN_GET_INVOICE NULL, 'PROCESS', '" . $param['VUSERNAME'] . "' , '" . $param['ID_COMPANY'] . "'  ; ";
        #        EXEC SP_AW_TRN_GET_INVOICE '', 'PROCESS', 'ROOT', 'AW' 
        $result = $this->db->query($SQL_CALLSP);
        $row = $result->row_array();

        return json_encode($row);
    }
    function sync_to_ceisa($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXECUTE SP_SYNC_ALL_FROM_CEISA  
        @VIDCOMPANY='AW',
        @VUSERNAME='pemiaw', 
        @VMODULE = 'aw'
        ";
        $result = $this->db->query($SQL_CALLSP);
        $row = $result->row_array();

        return json_encode($row);
    }
    function sync_cancel($param)
    {
        $vdata = $param["data"];
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_UPLOAD_CANCELFILE
        @VMODULE=?,
        @VDATA=?
        ";
        $data = array(
            '@VMODULE' => $param['module'],
            '@VDATA' => $vdata['FILE_ID']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }
    function mapping_invoice($param)
    {
        switch ($param["module"]) {
            case "aw":
                return $this->mapping_SPCALL($param, "SP_AW_SELECT_INVOICE");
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
        $this->db->from("AW_DRAFT_BICC_DETAIL A");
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
        $SQL_CALLSP = "EXEC SP_MAPPING_ITEM_AUTO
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
    }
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
    }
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
            A.CUST_CODE ,
            A.CUST_NAME,
            A.INVOICE_NO, 
            A.INVOICE_DATE
        ");
        $this->db->from("AW_DRAFT_SA A");
        $this->db->where("
        A.MAPPED_CUSTOMER is NULL OR
        A.MAPPED_CUSTOMER =''
        ");

        $this->db->group_by("
            A.CUST_CODE,
            A.CUST_NAME,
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
    function sync_automapping_supplier_2($param)
    {
        $this->load->database();
        $this->db->simple_query("
                UPDATE 
                AW_DRAFT_BICC_DETAIL
                SET 
                AW_DRAFT_BICC_DETAIL.MAPP_SUPPLIER = B.MAPP_SUPPLIER
                FROM 
                AW_DRAFT_BICC_DETAIL A
                LEFT JOIN 
                (
                    SELECT VENDOR,MAPP_SUPPLIER FROM AW_DRAFT_BICC_DETAIL A
                    WHERE
                    A.VENDOR IN (
                    SELECT 
                    A.VENDOR
                        FROM AW_DRAFT_BICC_DETAIL A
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

    function sync_automapping_supplier($param)
    {
        $this->load->database();
        $this->db->simple_query("
                UPDATE 
                    A
                SET 
                    A.MAPPED_CUSTOMER = B.GUEST_CODE
                FROM 
                    AW_DRAFT_SA A
                LEFT JOIN
                    AW_MST_CUSTOMERS B 
                        on 
                        (A.CUST_CODE = B.GUEST_CODE OR  A.CUST_CODE = B.CUST_ORA) 
                WHERE 
                    (A.MAPPED_CUSTOMER ='' OR A.MAPPED_CUSTOMER is NULL)
                    AND 
                    (A.CUST_CODE <> '' OR A.CUST_CODE IS NOT NULL )
        ");
        $data = array(
            'success' => 'true',
            'message' => 'Auto Mapping FinishGood Selesai'
        );
        return json_encode($data);
    }

    function sync_manualmapping_supplier($param)
    {
        $this->load->database();
        $this->db->simple_query("
                update AW_DRAFT_SA set
                MAPPED_CUSTOMER='" . $param['GUEST_CODE'] . "'
                where
                (CUST_CODE='" . $param['GUEST_CODE'] . "' OR CUST_CODE ='" . $param['CUST_ORA'] . "')
                AND 
                (MAPPED_CUSTOMER IS NULL OR MAPPED_CUSTOMER='')
        ");
        $data = array(
            'success' => 'true',
            'message' => 'Manual Mapping Supplier Selesai',
            'debug' => $this->db->last_query(),
        );
        return json_encode($data);
    }
    function read_invoice_mapping_itempart($param)
    {
        $this->load->database();
        $this->db->select("
            MAX(A.CUST_CODE) AS CUSTOMER, 
            MAX(A.INVOICE_NO) AS INVOICE_NO, 
            A.KIND,
            A.PART_CODE, 
            A.ARTICLE_CODE, 
            A.CUST_NAME
        ");
        $this->db->from("AW_DRAFT_SA A");
        $this->db->where("
            (A.MAPPED_GOODS is NULL OR
            A.MAPPED_GOODS ='')
        ");

        $this->db->group_by("
            A.KIND,
            A.PART_CODE, 
            A.ARTICLE_CODE, 
            A.CUST_NAME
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
                update AW_DRAFT_SA set
                MAPPED_GOODS='" . $param['PART_NO'] . "'
                where
                ARTICLE_CODE='" . $param['PART_NO'] . "' AND 
                (MAPPED_GOODS IS NULL OR MAPPED_GOODS='')
        ");
        $data = array(
            'success' => 'true',
            'message' => 'Manual Mapping FinishGood Selesai'
        );
        return json_encode($data);
    }
    function sync_automapping_itempart($param)
    {
        $this->load->database();
        $this->db->simple_query("
                UPDATE 
                    A
                SET 
                    A.MAPPED_GOODS = B.CODEING
                FROM 
                    AW_DRAFT_SA A
                LEFT JOIN
                    AW_MST_FINISHGOOD B 
                        on 
                        A.PART_CODE = B.STOCKNM AND A.ARTICLE_CODE = B.CODEING 
                WHERE 
                    (A.MAPPED_GOODS ='' OR A.MAPPED_GOODS is NULL)
                    AND 
                    (A.ARTICLE_CODE <> '' OR A.ARTICLE_CODE IS NOT NULL )
        ");

        $data = array(
            'success' => 'true',
            'message' => 'Auto Mapping FinishGood Selesai'
        );
        return json_encode($data);
    }
    function sync_get_from_ceisa($param)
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
        /*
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
        */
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
        $this->db->from("PAB_HEADER A");

        $this->db->where("A.NOMORAJU = '" . $param['NOMOR_AJU'] . "'");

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
        A.*,
        ");
        $this->db->from("PAB_BARANG A");
        $this->db->where(" A.EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "'");
        $arr_field = array(
            'A.ID'  => 'ID',
            'MAPP_PARTNO'  => 'MAPP_PARTNO',
            'ASURANSI'  => 'ASURANSI',
            'BRUTO'  => 'BRUTO',
            'CIF'  => 'CIF',
            'CIFRUPIAH'  => 'CIFRUPIAH',
            'DISKON'  => 'DISKON',
            'FLAG4TAHUN'  => 'FLAG4TAHUN',
            'FOB'  => 'FOB',
            'FREIGHT'  => 'FREIGHT',
            'HARGAEKSPOR'  => 'HARGAEKSPOR',
            'HARGAPENYERAHAN'  => 'HARGAPENYERAHAN',
            'HARGAPEROLEHAN'  => 'HARGAPEROLEHAN',
            'HARGASATUAN'  => 'HARGASATUAN',
            'ISIPERKEMASAN'  => 'ISIPERKEMASAN',
            'JUMLAHKEMASAN'  => 'JUMLAHKEMASAN',
            'JUMLAHREALISASI'  => 'JUMLAHREALISASI',
            'JUMLAHSATUAN'  => 'JUMLAHSATUAN',
            'KODEASALBAHANBAKU'  => 'KODEASALBAHANBAKU',
            'KODEASALBARANG'  => 'KODEASALBARANG',
            'KODEBARANG'  => 'KODEBARANG',
            'KODEDOKASAL'  => 'KODEDOKASAL',
            'KODEDOKUMEN'  => 'KODEDOKUMEN',
            'KODEGUNABARANG'  => 'KODEGUNABARANG',
            'KODEJENISKEMASAN'  => 'KODEJENISKEMASAN',
            'KODEKATEGORIBARANG'  => 'KODEKATEGORIBARANG',
            'KODEKONDISIBARANG'  => 'KODEKONDISIBARANG',
            'KODENEGARAASAL'  => 'KODENEGARAASAL',
            'KODEPERHITUNGAN'  => 'KODEPERHITUNGAN',
            'KODESATUANBARANG'  => 'KODESATUANBARANG',
            'MERK'  => 'MERK',
            'NDPBM'  => 'NDPBM',
            'NETTO'  => 'NETTO',
            'NILAIBARANG'  => 'NILAIBARANG',
            'NILAIJASA'  => 'NILAIJASA',
            'NILAITAMBAH'  => 'NILAITAMBAH',
            'NOMORAJU'  => 'NOMORAJU',
            'POSTARIF'  => 'POSTARIF',
            'SERIBARANG'  => 'SERIBARANG',
            'SPESIFIKASILAIN'  => 'SPESIFIKASILAIN',
            'TIPE'  => 'TIPE',
            'UANGMUKA'  => 'UANGMUKA',
            'UKURAN'  => 'UKURAN',
            'URAIAN'  => 'URAIAN',
            'VOLUME'  => 'VOLUME',
            'HARGAPATOKAN'  => 'HARGAPATOKAN',
            'KODEDAERAHASAL'  => 'KODEDAERAHASAL',
            'NILAIDANASAWIT'  => 'NILAIDANASAWIT',
            'BARANGTRANSID'  => 'BARANGTRANSID',
            'EDS_NOMOR_AJU'  => 'EDS_NOMOR_AJU',
            'EDS_SA_NO'  => 'EDS_SA_NO',
            'EDS_ID_HEADER'  => 'EDS_ID_HEADER',
            'ID_COMPANY'  => 'ID_COMPANY',
            'CREATE_USER'  => 'CREATE_USER',
            'CREATE_DATE'  => 'CREATE_DATE',
            'UPDATE_USER'  => 'UPDATE_USER',
            'UPDATE_DATE'  => 'UPDATE_DATE'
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
    function read_dokumenpabean_lampiran($param)
    {
        $this->load->database();
        $this->db->select("
        A.*,
        ");
        $this->db->from("PAB_DOKUMEN A");
        $this->db->where(" A.EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "'");


        $arr_field = array(
            'A.IDDOKUMEN'  => 'IDDOKUMEN',
            'A.KODEDOKUMEN'  => 'KODEDOKUMEN',
            'A.KODEFASILITAS'  => 'KODEFASILITAS',
            'A.NOMORDOKUMEN'  => 'NOMORDOKUMEN',
            'A.SERIDOKUMEN'  => 'SERIDOKUMEN',
            'A.TANGGALDOKUMEN'  => 'TANGGALDOKUMEN',
            'A.EDS_NOMOR_AJU'  => 'EDS_NOMOR_AJU',
            'A.EDS_SA_NO'  => 'EDS_SA_NO',
            'A.EDS_ID_HEADER'  => 'EDS_ID_HEADER',
            'A.ID_COMPANY'  => 'ID_COMPANY',
            'A.CREATE_USER'  => 'CREATE_USER',
            'A.CREATE_DATE'  => 'CREATE_DATE',
            'A.UPDATE_USER'  => 'UPDATE_USER',
            'A.UPDATE_DATE'  => 'UPDATE_DATE',
            'A.KODEIJIN'  => 'KODEIJIN',
            'A.URLDOKUMEN'  => 'URLDOKUMEN'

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
    function read_dokumenpabean_kontainer($param)
    {
        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("PAB_KONTAINER A");
        $this->db->where(" A.EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "'");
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
        $this->db->from("PAB_KEMASAN A");
        $this->db->where("A.EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' ");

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
        $this->db->from("PAB_JAMINAN A");
        $this->db->where("A.EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' ");

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function read_dokumenpabean_entitas_out($param)
    {
        $this->load->database();
        $this->db->distinct();
        $this->db->select("
                   *
        ");
        $this->db->from("PAB_ENTITAS A");
        $this->db->where(" A.EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' ");

        $arr_field = array(
            'ALAMATENTITAS'  => 'ALAMATENTITAS',
            'KODEENTITAS'  => 'KODEENTITAS',
            'KODEJENISAPI'  => 'KODEJENISAPI',
            'KODEJENISIDENTITAS'  => 'KODEJENISIDENTITAS',
            'KODESTATUS'  => 'KODESTATUS',
            'NAMAENTITAS'  => 'NAMAENTITAS',
            'NIBENTITAS'  => 'NIBENTITAS',
            'NOMORIDENTITAS'  => 'NOMORIDENTITAS',
            'NOMORIJINENTITAS'  => 'NOMORIJINENTITAS',
            'SERIENTITAS'  => 'SERIENTITAS',
            'TANGGALIJINENTITAS'  => 'TANGGALIJINENTITAS',
            'KODEDOKUMEN'  => 'KODEDOKUMEN',
            'KODENEGARA'  => 'KODENEGARA',
            'IDTABLESOURCE'  => 'IDTABLESOURCE',
            'EDS_NOMOR_AJU'  => 'EDS_NOMOR_AJU',
            'EDS_SA_NO'  => 'EDS_SA_NO',
            'EDS_ID_HEADER'  => 'EDS_ID_HEADER',
            'ID_COMPANY'  => 'ID_COMPANY',
            'CREATE_USER'  => 'CREATE_USER',
            'CREATE_DATE'  => 'CREATE_DATE',
            'UPDATE_USER'  => 'UPDATE_USER',
            'UPDATE_DATE'  => 'UPDATE_DATE'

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
        //$count= $query->count_all_results();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_packing_list($param)
    {
        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("AW_DRAFT_SA A");
        $this->db->where("
            A.SA_NO='" . $param['SA_NO'] . "' 
        ");

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function read_packing_list_header($param)
    {
        $this->load->database();
        $this->db->distinct();
        $this->db->select("
        INVOICE_NO , INVOICE_DATE, ARTICLE_CODE,  CUST_PART_CODE, COIL 
        ");
        $this->db->from("AW_DRAFT_SA A");
        $this->db->group_by(" INVOICE_NO , INVOICE_DATE, ARTICLE_CODE,  CUST_PART_CODE, COIL ");
        $this->db->where("
            A.SA_NO='" . $param['SA_NO'] . "' 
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
        $this->db->from("PAB_BARANG_TARIF A");
        $this->db->where("
            A.EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' 
        ");

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function read_dokumenpabean_bahan_baku($param)
    {
        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("PAB_BAHAN_BAKU A");
        $this->db->where("
            A.EDS_NOMOR_AJU='" . $param['NOMOR_AJU'] . "' 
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
        $this->db->distinct();
        $this->db->select("
        A.CUST_CODE,
        A.SA_NO,
        A.SA_DATE,
        A.INVOICE_NO,
        A.INVOICE_DATE,
        B.GUEST_CODE,
        B.GUEST_NAME,
        B.ADDRESS,
        B.NPWP,
        B.COUNTRY_CODE,
        B.CUST_ORA,
        B.CUST_ORA2
        
        ");
        $this->db->from("AW_DRAFT_SA A");
        $this->db->join("AW_MST_CUSTOMERS B ", "A.MAPPED_CUSTOMER = B.GUEST_CODE", "left");
        $this->db->where("A.SA_NO", $param['SA_NO']);
        /*$this->db->group_by("
            A.CUST_CODE,
            A.SA_NO,
            A.SA_DATE,
            A.INVOICE_NO,
            A.INVOICE_DATE,
            B.GUEST_CODE,
            B.GUEST_NAME,
            B.ADDRESS,
            B.NPWP,
            B.COUNTRY_CODE,
            B.CUST_ORA,
            B.CUST_ORA2
        ");
*/
        $arr_field = array(
            'A.CUST_CODE' => 'CUST_CODE',
            'A.SA_NO' => 'SA_NO',
            'A.SA_DATE' => 'SA_DATE',
            'A.INVOICE_NO' => 'INVOICE_NO',
            'A.INVOICE_DATE' => 'INVOICE_DATE',
            'A.GUEST_CODE' => 'GUEST_CODE',
            'A.GUEST_NAME' => 'GUEST_NAME',
            'A.ADDRESS' => 'ADDRESS',
            'A.NPWP'  => 'NPWP',
            'A.COUNTRY_CODE' => 'COUNTRY_CODE',
            'A.CUST_ORA' => 'CUST_ORA',
            'A.CUST_ORA2' => 'CUST_ORA2'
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

    function read_mappingdata_part($param)
    {
        $this->load->database();
        $this->db->distinct();
        $this->db->select("
            A.PART_CODE,
            A.CUST_PART_CODE,
            A.KIND,
            A.WSIZE,
            A.ARTICLE_CODE,
            A.MPQ,
            A.WEIGHT, 
            A.COIL,  
            A.TOTAL_PALLET,  
            A.TOTAL_BOX,  
            B.CODE_AW,
            B.CODEING,
            B.CODEING3,
            B.ORIGINAL_KIND,
            B.STOCKNM,
            B.KIND AS MASTER_KIND,
            B.WSIZE AS MASTER_WSIZE,
            B.COLOR AS MASTER_COLOR,
            C.NOMOR_HS,
            C.TARIF_BM,
            C.TARIF_CUKAI,
            C.TARIF_PPH,
            C.TARIF_PPN,
            C.TARIF_PPNBM
        ");
        $this->db->from("AW_DRAFT_SA A ");
        $this->db->join("AW_MST_FINISHGOOD B ", "A.MAPPED_GOODS = B.CODEING", "left");
        $this->db->join("MST_PART_HS C ", "B.NOMOR_HS = C.NOMOR_HS", "left");
        $this->db->where("A.SA_NO", $param['SA_NO']);
        /*$this->db->group_by("
                A.PART_CODE,
                A.CUST_PART_CODE,
                A.KIND,
                A.WSIZE,
                A.ARTICLE_CODE,
                A.MPQ,
                A.WEIGHT, 
                A.COIL,  
                A.TOTAL_PALLET,  
                A.TOTAL_BOX,  
                B.CODE_AW,
                B.CODEING,
                B.CODEING3,
                B.ORIGINAL_KIND,
                B.STOCKNM,
                B.KIND ,
                B.WSIZE,
                B.COLOR,
                C.NOMOR_HS,
                C.TARIF_BM,
                C.TARIF_CUKAI,
                C.TARIF_PPH,
                C.TARIF_PPN,
                C.TARIF_PPNBM
        ");*/


        $arr_field = array(
            'A.PART_CODE'  => 'PART_CODE',
            'A.CUST_PART_CODE'  => 'CUST_PART_CODE',
            'A.KIND'  => 'KIND',
            'A.WSIZE'  => 'WSIZE',
            'A.ARTICLE_CODE'  => 'ARTICLE_CODE',
            'A.MPQ'  => 'MPQ',
            'A.COIL'  => 'COIL',
            'A.TOTAL_PALLET'  => 'TOTAL_PALLET',
            'A.TOTAL_BOX'  => 'TOTAL_BOX',
            'B.CODE_AW'  => 'CODE_AW',
            'B.CODEING'  => 'CODEING',
            'B.CODEING3'  => 'CODEING3',
            'B.ORIGINAL_KIND'  => 'ORIGINAL_KIND',
            'B.STOCKNM'  => 'STOCKNM',
            'B.KIND'  => 'KIND',
            'B.WSIZE'  => 'WSIZE',
            'B.COLOR'  => 'COLOR',
            'C.NOMOR_HS'  => 'NOMOR_HS',
            'C.TARIF_BM'  => 'TARIF_BM',
            'C.TARIF_CUKAI'  => 'TARIF_CUKAI',
            'C.TARIF_PPH'  => 'TARIF_PPH',
            'C.TARIF_PPN'  => 'TARIF_PPN',
            'C.TARIF_PPNBM'  => 'TARIF_PPNBM'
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
    function read_draft_customer($param)
    {
        $this->load->database();
        $TSQL = "SELECT DISTINCT 
                    B.KODE_INTERNAL AS CUST_CODE ,
                    A.CUST_CODE AS GUEST_CODE ,
                    A.CUST_NAME AS SA_CONSIGNEE, 
                    B.NAMA AS CUST_NAME, 
                    B.NAMA AS INVOICE_NAME, 
                    B.ALAMAT AS ALAMAT, 
                    B.KODE_NEGARA AS KODE_NEGARA, 
                    C.URAIAN_NEGARA AS NAMA_NEGARA
                FROM 
                    AW_DRAFT_SA A 
                    JOIN REFERENSI_PEMASOK B ON A.CUST_CODE = B.KODE_ID 
                    JOIN referensi_negara C ON B.KODE_NEGARA = C.KODE_NEGARA 
                WHERE 
                A.NOMOR_AJU IS NULL 
";
        /*$this->db->distinct();
        /*$this->db->select("
            B.KODE_INTERNAL AS CUST_CODE ,
            A.CUST_CODE AS GUEST_CODE ,
            A.CUST_NAME AS SA_CONSIGNEE, 
            B.NAMA AS CUST_NAME, 
            B.NAMA AS INVOICE_NAME, 
            B.ALAMAT AS ALAMAT, 
            B.KODE_NEGARA AS KODE_NEGARA, 
            C.URAIAN_NEGARA AS NAMA_NEGARA
        "); 
        $this->db->from ("AW_DRAFT_SA A 
         JOIN REFERENSI_PEMASOK B ON A.CUST_CODE = B.KODE_ID 
         JOIN referensi_negara C ON B.KODE_NEGARA = C.KODE_NEGARA 
        ") ; 
        $this->db->where("A.NOMOR_AJU IS NULL "); 
        */
        /*
        $this->db->group_by (
            "     A.CUST_CODE
                , A.CUST_NAME 
                , B.NAMA 
                
                , B.KODE_INTERNAL 
                , B.ALAMAT 
                , B.KODE_NEGARA 
                , C.URAIAN_NEGARA
            "
        ); 
        */
        $arr_field = array(
            'A.CUST_CODE' => 'CUST_CODE',
            'A.CUST_NAME' => 'SA_CONSIGNEE',
            'B.GUEST_NAME' => 'CUST_NAME',
            'B.INV_NAME' => 'INVOICE_NAME',
            'B.ADDRESS' => 'ALAMAT',
            'B.COUNTRY_CODE' => 'KODE_NEGARA',
            'C.URAIAN_NEGARA' => 'NAMA_NEGARA',
            'B.INV_PREFIX' => 'INV_PREFIX',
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

        #$query = $this->db->get();
        $query = $this->db->query($TSQL);
        $rows = $query->result_array();
        //$count= $query->count_all_results();
        $data = array(
            'Rows' => $rows

        );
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
        $this->db->from("AW_DRAFT_BICC_DETAIL A");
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
            A.SA_NO,
            A.SA_DATE,
            A.CUST_CODE ,
            A.CUST_NAME, 
            A.NOMOR_PENGANGKUT,
            SUM(A.QTY_LOT) AS QTY ,
            CAST(A.INVOICE_PRICE AS NUMERIC(18,5)) AS INVOICE_PRICE
        ");
        $this->db->from("AW_DRAFT_SA A");
        $this->db->where("
            A.IS_PROCESSED = 0 AND A.NOMOR_AJU IS NULL AND
            A.MAPPED_CUSTOMER='" . $param['CUST_CODE'] . "' 
        ");

        $this->db->group_by("
            A.SA_NO,
            A.SA_DATE,
            A.CUST_CODE ,
            A.CUST_NAME, 
            A.NOMOR_PENGANGKUT,
            A.INVOICE_PRICE
            
        ");
        $arr_field = array(
            'A.SA_NO' => 'SA_NO',
            'A.SA_DATE' => 'SA_DATE',
            'A.CUST_CODE' => 'CUST_CODE',
            'A.CUST_NAME' => 'CUST_NAME',
            'A.NOMOR_PENGANGKUT' => 'NOMOR_PENGANGKUT',
            'A.QTY' => 'QTY',
            'A.INVOICE_PRICE' => 'INVOICE_PRICE'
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
        //$count= $query->count_all_results();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function SP_AW_DRAFT_SELECT_INVOICE_OLD($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_DRAFT_SELECT_INVOICE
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

    function SP_AW_DRAFT_OUT_SELECT_INVOICE($param)
    {

        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_DRAFT_OUT_SELECT_INVOICE
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VSA_NO=?,
        @VCUST_NO=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VSA_NO' => $param['SA_NO'],
            '@VCUST_NO' => $param['CUST_NO']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return json_encode($row);
    }

    function proses_save_dokumen_draft($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_CREATE_BC_OUT_27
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
    function view_invoice_wms($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_TRN_GET_INVOICE '', 'LOAD', " . $param['VUSERNAME'] . " , " . $param['ID_COMPANY'] . " ; ";
        $result = $this->db->query($SQL_CALLSP);
        $row = $result->result_array();

        return json_encode($row);
    }

    function get_exbc_per_lot($param)
    {
        $this->load->database();
        $this->db->distinct();
        $this->db->select(" 
            A.BC_TYPE AS IN_KODE_DOKUMEN_ASAL
            , A.NOMOR_AJU AS IN_NOMOR_AJU_ASAL
            , A.NOMOR_DAFTAR AS IN_NOMOR_DAFTAR_ASAL 
            , A.TANGGAL_DAFTAR AS IN_TANGGAL_DAFTAR_ASAL 
            , A.SERI_BARANG AS IN_SERI_BAHAN_BAKU
            , A.PART_NO AS IN_KODE_BARANG_BB

            , A.QTY_USAGE AS BOM_CONSUMPTION
            , A.CIF_DETAIL AS IN_CIF_BB 
            , A.HARGA_PENYERAHAN_DETAIL AS IN_HARGA_PENYERAHAN 
            , A.ARTICLE_CODE AS ARTICLE_CODE 
            , A.TANGGAL_AJU AS IN_TANGGAL_AJU_ASAL 
            , A.LOT_NO AS LOT_NO 

            
        ");
        $this->db->from('AW_TRN_PROD_EXBC A');
        $this->db->where(
            "
        A.LOT_NO='" . $param['KODE_LOT'] . "' 
        "
        );

        $arr_field = array(
            'A.BC_TYPE' => 'IN_KODE_DOKUMEN_ASAL',
            'A.NOMOR_AJU' => 'IN_NOMOR_AJU_ASAL',
            'A.NOMOR_DAFTAR' => 'IN_NOMOR_DAFTAR_ASAL',
            'A.TANGGAL_DAFTAR' => 'IN_TANGGAL_DAFTAR_ASAL',
            'A.SERI_BARANG' => 'IN_SERI_BAHAN_BAKU',
            'A.PART_NO' => 'IN_KODE_BARANG_BB',

            'A.QTY_USAGE' => 'BOM_CONSUMPTION',
            'A.CIF_DETAIL' => 'IN_CIF_BB',
            'A.HARGA_PENYERAHAN_DETAIL' => 'IN_HARGA_PENYERAHAN',
            'A.ARTICLE_CODE' => 'ARTICLE_CODE',
            'A.TANGGAL_AJU' => 'IN_TANGGAL_AJU_ASAL',
            'A.LOT_NO' => 'LOT_NO',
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

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        $rows = $query->result_array();
        #die ($this->db->last_query());
        $debug = $this->db->last_query();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows,
            'DEBUG' => $debug,
        );
        return json_encode($data);
    }
}