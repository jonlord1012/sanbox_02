<?php
class Minv_material_in extends CI_Model {

    function read($param){
        switch ($param["method"]) {
            case "read_list_dokumen":
                return $this->read_list_dokumen($param);
                break;
            case "read_data":
                return $this->read_data($param);
                break;
            case "read_integrasi_pis":
                return $this->read_integrasi_pis($param);
                break;
            case "receiving_edit_item":
                return $this->receiving_edit_item($param);
                break;
            case "read_groupitem":
                return $this->read_groupitem($param);
                break;
            default:
              return false;
          }
    }
    function read_groupitem($param){
        $this->load->database();
        $this->db->select("
        MODE_CODE,MODE_NAME
        
        ");
        $this->db->from("a_matrix A");
        $this->db->where("
            ID_COMPANY='WH'
            AND MODE_CATEGORY='inv_material_groupitem'

        ");
        
      
        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'],true);
            foreach ($keyval as $key =>$val ) {
                $this->db->order_by( $val["property"], $val['direction']);
            }
        }
        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'],$param['start']);
        }
        
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function read_data($param){
        $this->load->database();
        $this->db->select("
        A.RECEIPT_DATE,
        A.RECEIPT_NO,
        A.INVOICE_NO,
        A.PART_NO,
        A.MAPP_PARTNO,
        A.PART_NAME,
        A.GROUP_ITEM,
        B.MODE_NAME as GROUP_ITEM_NAME,
        A.INVOICE_QTY,
        A.RECEIPT_QTY,
        A.SUMBER_DATA,
        A.JENIS_INPUT,
        A.BC_TYPE,
        A.NOMOR_AJU,
        A.TANGGAL_AJU,
        A.NOMOR_DAFTAR,
        A.TANGGAL_DAFTAR,
        A.SUPPLIER_KODE_INTERNAL,
        A.SUPPLIER_NAME,
        A.CREATE_USER,
        A.CREATE_DATE
        
        ");
        $this->db->from("wh_inv_detail A");
        $this->db->join("a_matrix B","A.GROUP_ITEM = B.MODE_CODE","left");
        $this->db->where("A.GROUP_ITEM<>'2'");
        $this->db->where("A.SUMBER_DATA NOT IN ('MOLTS','LP')");
        $arr_field = array(
            "A.NOMOR_AJU"=>"NOMOR_AJU",
            "A.TANGGAL_AJU"=>"TANGGAL_AJU",
            "A.NOMOR_DAFTAR"=>"NOMOR_DAFTAR",
            "A.RECEIPT_NO"=>"RECEIPT_NO",
            "A.RECEIPT_DATE"=>"RECEIPT_DATE",
            "A.INVOICE_NO"=>"INVOICE_NO",
            "A.PART_NO"=>"PART_NO",
            "A.MAPP_PARTNO"=>"MAPP_PARTNO",
            "B.MODE_NAME"=>"GROUP_ITEM_NAME",
            "A.RECEIPT_QTY"=>"RECEIPT_QTY",
            "A.INVOICE_QTY"=>"INVOICE_QTY",
            "A.SUMBER_DATA"=>"SUMBER_DATA",
            "A.RECEIPT_QTY"=>"RECEIPT_QTY",
            "A.JENIS_INPUT"=>"JENIS_INPUT",
            "A.BC_TYPE"=>"BC_TYPE",
            "A.TANGGAL_DAFTAR"=>"TANGGAL_DAFTAR",
            "A.SUPPLIER_KODE_INTERNAL"=>"SUPPLIER_KODE_INTERNAL",
            "A.SUPPLIER_NAME"=>"SUPPLIER_NAME",
            "A.CREATE_USER"=>"CREATE_USER",
            "A.CREATE_DATE"=>"CREATE_DATE",
            
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->like(array_search($val['property'],$arr_field),$val['value']);
            }
        }

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'],true);
            foreach ($keyval as $key =>$val ) {
                $this->db->order_by( $val["property"], $val['direction']);
            }
        }
        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'],$param['start']);
        }
        
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function read_list_dokumen($param){
        $this->load->database();
        $this->db->select("
        *
        ");
        $this->db->from("VW_WH_DOKUMEN_INVOICE_BELUM_RECEIPT A");
        $this->db->where("
            NOT A.MODE_SOURCE IN ('MOLTS','LP')
        ");
        
        $arr_field = array(
            "A.NOMOR_AJU"=>"NOMOR_AJU",
            "A.TANGGAL_AJU"=>"TANGGAL_AJU",
            "A.NOMOR_DAFTAR"=>"NOMOR_DAFTAR",
            "A.TANGGAL_DAFTAR"=>"TANGGAL_DAFTAR",
            "A.BC_TYPE"=>"BC_TYPE",
            "A.MODE_SOURCE"=>"MODE_SOURCE",
            "A.KODE_INTERNAL"=>"KODE_INTERNAL",
            "A.NAMA_VENDOR"=>"NAMA_VENDOR",
            "A.INVOICE_NO"=>"INVOICE_NO",
            
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->like(array_search($val['property'],$arr_field),$val['value']);
            }
        }

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'],true);
            foreach ($keyval as $key =>$val ) {
                $this->db->order_by( $val["property"], $val['direction']);
            }
        }
        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'],$param['start']);
        }
        
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function receiving_edit_item($param){
        $vdata = json_decode($param['vdata'],true);
        $this->load->database();
        $SQL = "
        WITH WH_IN as (
                SELECT A.NOMOR_AJU,A.INVOICE_NO,MAX(A.PART_NO) as PART_NO,A.MAPP_PARTNO,SUM(isnull(A.RECEIPT_QTY,0)) as QTY_INPUT  FROM wh_inv_detail A 
                WHERE 
                A.NOMOR_AJU='".$vdata['NOMOR_AJU']."' AND 
                A.RECEIPT_NO='".$vdata['RECEIPT_NO']."'
                GROUP BY 
                A.NOMOR_AJU,A.INVOICE_NO,A.MAPP_PARTNO
        ),
        DOKUMEN_IN as (
        SELECT A.NOMOR_AJU,A.INVOICE_NO,A.MAPP_PARTNO,A.PART_NAME,A.KODE_SATUAN,A.SERI_BARANG,A.INVOICE_QTY,A.IN_QTY,A.SISA_QTY FROM VW_WH_DOKUMEN_PART_STOCK A 
        WHERE 
        A.NOMOR_AJU ='".$vdata['NOMOR_AJU']."'
        )
        SELECT
        A.NOMOR_AJU,A.INVOICE_NO,isnull(B.PART_NO,A.MAPP_PARTNO) as PART_NO,A.MAPP_PARTNO,A.PART_NAME,A.KODE_SATUAN,A.SERI_BARANG,A.INVOICE_QTY,
        (A.IN_QTY - isnull(B.QTY_INPUT,0)) as IN_QTY,
        (A.SISA_QTY + isnull(B.QTY_INPUT,0)) as SISA_QTY,
        isnull(B.QTY_INPUT,0) as INPUT_QTY
        FROM DOKUMEN_IN A 
        LEFT JOIN WH_IN B on A.NOMOR_AJU = B.NOMOR_AJU AND A.INVOICE_NO = B.INVOICE_NO AND A.MAPP_PARTNO = B.MAPP_PARTNO
         Order by A.SERI_BARANG
         
        ";
        
        $result = $this->db->query($SQL);
        $rows = $result->result_array();
        return json_encode($rows); 
    }
    function process_data($param){
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_WH_INVENTORY_IN_MANUAL
        @VUSERNAME=?,
        @VMODULE=?,
        @VHEADER=?,
        @VDETAIL=?
        
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'], 
            '@VMODULE' =>  $param['modul'] ?? '',
            '@VHEADER' => $param['header'] ?? '{}', 
            '@VDETAIL' =>  $param['detail'] ?? '{}', 
            
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        
        return json_encode($row);
    }
    function read_integrasi_pis($param){
        $this->load->database();

        $this->db->select("
        A.*,B.RECEIPT_NO,B.RECEIPT_QTY,
        CASE 
        WHEN B.RECEIPT_NO is null THEN 'NO'
        WHEN A.QTY <> B.RECEIPT_QTY THEN 'NO'
        ELSE 'OK'
        END as NSTATUS
        ");
        $this->db->from("POOLING_WAREHOUSE_PIS A"); 
        $this->db->join("WH_INV_DETAIL B","A.INVOICE_NO = B.INVOICE_NO and A.PART_NO=B.MAPP_PARTNO","left"); 

        $arr_field = array(
            "B.NSTATUS"=>"NSTATUS",
            "B.RECEIPT_QTY"=>"RECEIPT_QTY",
            "B.RECEIPT_NO"=>"RECEIPT_NO",
            "A.RECEIPT_DATE"=>"RECEIPT_DATE",
            "A.INVOICE_NO"=>"INVOICE_NO",
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                if($val['property'] ==='NSTATUS'){
                    $this->db->where(
                        "
                        CASE 
                            WHEN B.RECEIPT_NO is null THEN 'NO'
                            WHEN A.QTY <> B.RECEIPT_QTY THEN 'NO'
                            ELSE 'OK'
                        END = '".$val['value']."'
                        "
                    );
                }else{
                    $this->db->like(array_search($val['property'],$arr_field),$val['value']);
                }
                    
            }
        }
        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'],true);
            foreach ($keyval as $key =>$val ) {
                $this->db->order_by( $val["property"], $val['direction']);
            }
        }
        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'],$param['start']);
        }
        
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function process_integrasi($param){
        $this->load->database();
        $SQL = "
            DECLARE @TBL_INVOICE table (
                ID Int identity,
                INVOICE_NO varchar(50)
            );
            INSERT INTO @TBL_INVOICE (INVOICE_NO)
            SELECT DISTINCT INVOICE_NO FROM VW_WH_DOKUMEN_INVOICE_BELUM_RECEIPT;
            
            DECLARE @RowNum INT = 1;
            DECLARE @TotalRows INT = (SELECT COUNT(*) FROM @TBL_INVOICE);
            
            -- Lakukan perulangan menggunakan WHILE
            WHILE @RowNum <= @TotalRows
            BEGIN
            
                DECLARE @CurrentInvoiceNo varchar(50);
                SELECT @CurrentInvoiceNo = INVOICE_NO FROM @TBL_INVOICE WHERE ID = @RowNum;
                    
                    EXEC SP_SYNC_WAREHOUSE_PIS_TO_INVENTORY @CurrentInvoiceNo;
                
                SET @RowNum = @RowNum + 1;
            END;
        
        ";
        
        $this->db->simple_query($SQL);
        $data[0] = array(
            'success' => 'true',
                'message' => 'Sinkronisasi selesai'
             );
        return json_encode($data );
        
    }
    
}