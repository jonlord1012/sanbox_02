<?php
class Msync_doc_coo extends CI_Model {

    function read($param){
        switch ($param["method"]) {
            case "list_bc":
                return $this->list_bc($param);
                break;
            case "read_data":
                return $this->read_data($param);
                break;
            case "read_supplier_draft":
                return $this->read_supplier_draft($param);
                break;
            case "read_invoice_draft":
                return $this->read_invoice_draft($param);
                break;
            case "read_sumberdokumen":
                return $this->read_sumberdokumen($param);
                break;
            case "read_sumberdokumen_detail":
                return $this->read_sumberdokumen_detail($param);
                break;
            case "read_vendor_belum_mapping":
                return $this->read_vendor_belum_mapping($param);
                break;
            case "read_part_belum_mapping":
                return $this->read_part_belum_mapping($param);
                break;
                
                
            default:
            return false;
        }
    }
    function list_bc($param){
        $this->load->database();
        $SQL = "
            SELECT * FROM a_matrix where 
            MODE_CATEGORY='DRAFT_DOKUMEN_COO' AND 
            ID_COMPANY = '" . $param['ID_COMPANY'] . "'
            ORDER BY MODE_SHORT
        ";
        
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows); 
    }
    function read_data($param){
        $this->load->database();
        $this->db->select("
            A.VENDOR,
            A.INVOICE_NO,
            A.INVOICE_DATE,
            A.BC_TYPE,
            A.NOMOR_AJU,
            A.TANGGAL_AJU,
            A.NOMOR_DAFTAR,
            A.TANGGAL_DAFTAR,
            A.MAPP_SUPPLIER,
            MAX(B.NAMA) as NAMA
        ");
        $this->db->from("upload_coo_detail A");
        $this->db->join("referensi_pemasok B","A.MAPP_SUPPLIER = B.KODE_INTERNAL","left");
        $this->db->where("A.INVOICE_NO IS NOT NULL");

        switch ($param["cbo_filterkey"]) {
            case "1":
                $this->db->where("A.MAPP_SUPPLIER IS NULL");
                break;
            case "2":
                $this->db->where("A.MAPP_PARTNO IS NULL");
                break;
            case "3":
                $this->db->where("C.NOMOR_DOKUMEN IS NULL");
                break;
            case "4":
                $this->db->where("A.NOMOR_AJU IS NOT NULL");
                $this->db->where("A.INVOICE_NO NOT IN (SELECT C.INVOICE_NO FROM wh_inv_detail C group by C.INVOICE_NO) ");
                break;
            case "5":
                $this->db->where("A.BC_TYPE='23'");
                break;
            case "6":
                $this->db->where("A.BC_TYPE='23KURIR'");
                break;
            case "7":
                $this->db->where("A.BC_TYPE='20KURIR'");
                break;
            case "8":
                $this->db->where("A.BC_TYPE='40'");
                break;
            case "9":
                $this->db->where("A.BC_TYPE='271'");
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
            A.MAPP_SUPPLIER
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
    function process_data($param){
        $vheader = json_decode($param['vheader'],true) ;
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_MODUL_COO_".$vheader['BC_TYPE']."
        @VIDCOMPANY=?,
        @VUSERNAME=?,
        @VHEADER=?,
        @VDETAIL=?,
        @VMODULE=?
        ";
        $data = array(
            '@VIDCOMPANY' => $param['ID_COMPANY'], 
            '@VUSERNAME' => $param['VUSERNAME'], 
            '@VHEADER' =>  $param['vheader'],
            '@VDETAIL' =>  $param['vdata'],
            '@VMODULE' =>  $param['module'],
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->result_array();

        return json_encode($rows); 

    }
    function process_upload($param){
        
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_MODUL_COO_UPLOAD
        @VINVOICE_NO=?
        ";
        $data = array(
            '@VINVOICE_NO' => $param['VINVOICE_NO'] ?? ''
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $rows = $result->result_array();

        return json_encode($rows); 

    }
    function read_supplier_draft($param){
        $this->load->database();
        $SQL = "
            WITH 
            NMAPP_SUPPLIER AS (
            SELECT DISTINCT VENDOR,MAPP_SUPPLIER
            FROM upload_coo_detail 
            WHERE MAPP_SUPPLIER IS NOT NULL AND BC_TYPE IS NULL
            )
            SELECT
            A.VENDOR,A.MAPP_SUPPLIER as KODE_INTERNAL,B.NAMA,B.ALAMAT,B.KODE_NEGARA
            FROM NMAPP_SUPPLIER A
            LEFT JOIN referensi_pemasok B on A.MAPP_SUPPLIER = B.KODE_INTERNAL
        ";
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows); 

    }
    function read_invoice_draft($param){
        $this->load->database();
        $SQL = "
                WITH CT_INV_DISABLE as (
                -- mencari invoice yang belum selesai mapping
                SELECT INVOICE_NO
                FROM upload_coo_detail A
                WHERE 
                A.BC_TYPE is null
                AND (A.MAPP_SUPPLIER is NULL OR A.MAPP_PARTNO is NULL)
                GROUP BY INVOICE_NO
                ),
                CT_INV_ENABLE as (
                -- menampilkan invoice yang bisa di proses
                SELECT DISTINCT A.INVOICE_NO
                FROM upload_coo_detail A
                LEFT JOIN CT_INV_DISABLE B on A.INVOICE_NO = B.INVOICE_NO
                WHERE 
                A.BC_TYPE is NULL 
                AND A.MAPP_SUPPLIER is not NULL 
                AND A.MAPP_PARTNO is not NULL 
                AND B.INVOICE_NO is NULL
                )
                SELECT
                B.VENDOR,B.INVOICE_NO, CONVERT(DATE,B.INVOICE_DATE,112) as INVOICE_DATE,
                SUM(CASE WHEN B.MAPP_PARTNO is NULL THEN 1 ELSE 0 END) as BELUM_MAPPING,
                COUNT(B.MAPP_PARTNO) as TOTAL_ITEM,MAX(B.CARA_BAYAR) as CARA_BAYAR,
                MAX(B.CURRENT_MONEY) as VALUTA,
                C.NAMA,C.KODE_INTERNAL
                FROM CT_INV_ENABLE A 
                LEFT JOIN upload_coo_detail B on A.INVOICE_NO = B.INVOICE_NO
                LEFT JOIN referensi_pemasok C on B.MAPP_SUPPLIER = C.KODE_INTERNAL
                where 
                B.VENDOR='".$param['VENDOR']."'
                GROUP BY
                B.VENDOR,B.INVOICE_NO,B.INVOICE_DATE,C.NAMA,C.KODE_INTERNAL
        ";
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows);  

    }
    function read_sumberdokumen($param){
        $this->load->database();
        $this->db->select("
        A.VENDOR,A.INVOICE_NO,A.INVOICE_DATE,A.TRANSPORT_WAY,A.CARA_BAYAR,A.CURRENT_MONEY,A.MAPP_SUPPLIER,B.NAMA,A.BC_TYPE
        ");
        $this->db->from("upload_coo_detail A");
        $this->db->distinct();
        $this->db->join("referensi_pemasok B","A.MAPP_SUPPLIER = B.KODE_INTERNAL","LEFT");
        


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
    function read_sumberdokumen_detail($param){
        
        $this->load->database();
        $SQL = "
            SELECT * FROM upload_coo_detail where 
            VENDOR='".$param['VENDOR']."' and INVOICE_NO='".$param['INVOICE_NO']."'
        ";
        
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows); 
    }
    function read_vendor_belum_mapping($param){
        //menampilkan dokumen vendor dan invoice yang belum melakukan mapping
        $this->load->database();
        $SQL = "
            WITH CT_UPLOAD as (
            SELECT DISTINCT VENDOR,INVOICE_NO,TRY_CONVERT(DATE,INVOICE_DATE,112) as INVOICE_DATE
             FROM upload_coo_detail 
            WHERE 
            BC_TYPE is NULL AND 
            MAPP_SUPPLIER is NULL
            )
            SELECT * FROM CT_UPLOAD
        ";
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows); 
    }
    function read_part_belum_mapping($param){
        //menampilkan dokumen item Part yang belum melakukan mapping
        $this->load->database();
        $SQL = "
            WITH CT_UPLOAD as (
            SELECT DISTINCT VENDOR,TRY_CONVERT(DATE,INVOICE_DATE,112) as INVOICE_DATE,INVOICE_NO,ITEM_NUMBER,DESCRIPTION,MAPP_PARTNO,MAPP_SUPPLIER
                FROM upload_coo_detail 
            WHERE 
            BC_TYPE is NULL AND 
            MAPP_PARTNO is NULL
            )
            SELECT A.*,B.NAMA FROM CT_UPLOAD A
            LEFT JOIN referensi_pemasok B on A.MAPP_SUPPLIER = B.KODE_INTERNAL
        ";
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows); 
    }
    function mapping_auto($param){
        $this->load->database();
        $SQL = "
            
            -- update berdasarkan kode COO pada table referensi_pemasok
            UPDATE T SET 
            T.MAPP_SUPPLIER = S.KODE_INTERNAL
            FROM upload_coo_detail T 
            INNER JOIN referensi_pemasok S on T.VENDOR = S.KODE_COO
            WHERE
            T.MAPP_SUPPLIER is NULL;

            -- update Part berdasarkan table mst_part
            UPDATE T SET 
            T.MAPP_PARTNO = S.PART_NO
            FROM upload_coo_detail T 
            INNER JOIN VW_MST_PART_WH S on T.ITEM_NUMBER = S.PART_ALL
            WHERE
            T.MAPP_PARTNO is NULL;


        ";

        if ($this->db->simple_query($SQL))
        {
            $out= array(
                'success'=>'true',
                'message'=>'Mapping Auto Selesai'
            ); 
        }
        else
        {
            $out= array(
                'success'=>'true',
                'message'=>'Mapping Auto Gagal'
            ); 
        }

        
        return json_encode($out);
    }
    function mapping_itempart($param){

    }
    function hapus_sumberdata($param){
        $vdt = json_decode($param['vdata'],true);
        $this->load->database();
        $SQL = "
            DECLARE @VINVOICENO varchar(max) ='".$vdt['INVOICE_NO']."';
            delete from upload_coo_detail where INVOICE_NO=@VINVOICENO;

        ";
        $result = $this->db->query($SQL);
        $rows = $result->result_array();

        return json_encode($rows); 
    }

}