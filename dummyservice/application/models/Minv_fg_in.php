<?php
class Minv_fg_in extends CI_Model {

    function read($param){
        switch ($param["method"]) {
            case "read_group_conveyor":
                return $this->read_group_conveyor($param);
                break;
            case "SP_INV_FG_IN":
                return $this->SP_INV_FG_IN($param);
                break;
            case "read_in_fg":
                return $this->read_in_fg($param);
                break;
            case "list_poly_header":
                return $this->list_poly_header($param);
                break;
            case "list_poly_detail":
                return $this->list_poly_detail($param);
                break;
            case "list_production_bom":
                return $this->list_production_bom($param);
                break;
                
                
            default:
              return false;
          }
    }
    function read_group_conveyor($param){
        $this->load->database();
        $this->db->select("
        A.CV
        ");
        $this->db->from("
        (
            SELECT 'ALL DATA' as CV
            UNION ALL
            SELECT 
            A.CV
             FROM wh_fg_in A
            GROUP BY
            A.CV ) A
        ");
        
        $arr_field = array(
            'A.NOMOR_AJU'=>'NOMOR_AJU',
            'A.TANGGAL_AJU'=>'TANGGAL_AJU',
            'A.NOMOR_DAFTAR'=>'NOMOR_DAFTAR',
            'A.TANGGAL_DAFTAR'=>'TANGGAL_DAFTAR',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->where(array_search($val['property'],$arr_field),$val['value']);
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
        return json_encode($rows );
    }
    function read_in_fg($param){
        $this->load->database();
        $this->db->select("
        
        A.FGID,
        A.FGIN_DATE,
        A.ASSY_NO,
        A.ASSY_CODE,
        A.CARLINE,
        A.POLY_NO,
        A.POLY_STATUS,
        A.PALLET_NO,
        A.QTY,
        A.CREATE_USER,
        A.CREATE_DATE,
        A.UPDATE_USER,
        A.UPDATE_DATE

        ");
        $this->db->from("
        (
            SELECT
            A.FGID,
            A.FGIN_DATE,
            A.ASSY_NO,
            A.ASSY_CODE,
            A.CARLINE,
            A.POLY_NO,
            CASE 
            WHEN B.PollyLabelId is null THEN 'NO'
            ELSE 'YES'
            END as POLY_STATUS,
            A.PALLET_NO,
            A.QTY,
            A.CREATE_USER,
            A.CREATE_DATE,
            A.UPDATE_USER,
            A.UPDATE_DATE
            FROM wh_fg_in A
            LEFT JOIN wh_prod_header B ON A.POLY_NO = B.PollyLabelId
            ) A
        ");
        $this->db->distinct();
        $arr_field = array(
            'A.POLY_STATUS'=>'POLY_STATUS',
            'A.FGIN_DATE'=>'FGIN_DATE',
            'A.ASSY_NO'=>'ASSY_NO',
            'A.ASSY_CODE'=>'ASSY_CODE',
            'A.CARLINE'=>'CARLINE',
            'A.POLY_NO'=>'POLY_NO',
            'A.PALLET_NO'=>'PALLET_NO',
            'A.CREATE_USER'=>'CREATE_USER',
            'A.CREATE_DATE'=>'CREATE_DATE',
            'A.UPDATE_USER'=>'UPDATE_USER',
            'A.UPDATE_DATE'=>'UPDATE_DATE',
            'A.QTY'=>'QTY',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->like(array_search($val['property'],$arr_field),$val['value']);
            }
        }

        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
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
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function list_production_bom($param){
        $this->load->database();
        $SQL = "
            DECLARE @VINVOICE_NO as nvarchar(max)='".$param['INVOICE_NO']."';
            DECLARE @VPROD_DATE as nvarchar(max)='".$param['PROD_DATE']."';
            DECLARE @VPART_NO as nvarchar(max)='".$param['PART_WH']."';

            
            DECLARE @VARTICLE_CODE as nvarchar(max);
            DECLARE @VDELIVERY_DATE as date ;
            DECLARE @VOUT_DATE as date ;
            DECLARE @VMPQ as int;

            SELECT TOP 1 @VDELIVERY_DATE=DELIVERY_DATE FROM wh_fg_delivery_aw A WHERE A.DELIVERY_NO=@VINVOICE_NO AND A.CODE_CUSTOMER='PEMI';

            SELECT TOP 1 @VARTICLE_CODE=ARTICLE_CODE,
            @VMPQ = (cast(A.STOCK_MPQ as int) * cast(A.DELIVERY_QTY as int) ) from wh_fg_delivery_aw A
            WHERE
            A.CODE_CUSTOMER='PEMI'
            AND A.DELIVERY_NO=@VINVOICE_NO
            AND (A.PART_NO_WH=@VPART_NO OR A.PART_NO_AW=@VPART_NO);


            SELECT TOP 1 @VOUT_DATE=OUT_DATE FROM wh_wip_detail_out_aw A 
            WHERE A.ASSY_PRODUCTION=@VARTICLE_CODE AND A.OUT_DATE<=@VDELIVERY_DATE ORDER BY A.OUT_DATE DESC;


            SELECT 
            A.ASSY_PRODUCTION as ARTICLE_CODE,
            A.INVOICE_NO,
            A.PART_NO,
            A.MAPP_PARTNO,
            @VMPQ as MPQ,
            B.QTY,
            (B.QTY / @VMPQ) as QTY_BOM,
            A.BC_TYPE,
            A.NOMOR_AJU,A.TANGGAL_AJU,A.NOMOR_DAFTAR,A.TANGGAL_DAFTAR

            from wh_wip_detail_out_aw A
            LEFT JOIN wh_prod_detail_aw B on A.ASSY_PRODUCTION = B.ARTICLE_CODE AND A.OUT_DATE = B.PROD_DATE AND A.MAPP_PARTNO = B.PART_NO
            WHERE 
            A.ASSY_PRODUCTION=@VARTICLE_CODE AND 
            A.OUT_DATE=@VOUT_DATE
        ";
        
        $result = $this->db->query($SQL);
        $row = $result->result_array();
        
        return json_encode($row );

    }
    function read_list_source_coo($param){
        $this->load->database();
        $this->db->select("
            A.VENDOR,
            A.NAMA_VENDOR,
            A.NOMOR_AJU,
            A.TANGGAL_AJU,
            A.NOMOR_DAFTAR,
            A.TANGGAL_DAFTAR,
            A.INVOICE_NO
        ");
        $this->db->from("
        (
            SELECT 
            MAX(A.VENDOR) as VENDOR,
            (SELECT TOP 1 NAMA FROM referensi_pemasok WHERE KODE_INTERNAL=MAX(A.MAPP_SUPPLIER)) as NAMA_VENDOR,
            A.NOMOR_AJU,
            A.INVOICE_NO,
            FORMAT(MAX(A.TANGGAL_AJU),'yyyy-MM-dd') as TANGGAL_AJU,
            MAX( A.NOMOR_DAFTAR) as NOMOR_DAFTAR,
            FORMAT(MAX(A.TANGGAL_DAFTAR),'yyyy-MM-dd') as TANGGAL_DAFTAR
             FROM upload_coo_detail A
            LEFT JOIN tr_bc_header B on A.NOMOR_AJU = B.NOMOR_AJU
            WHERE
            A.MAPP_SUPPLIER IS NOT NULL AND
            A.NOMOR_AJU IS NOT NULL AND
            B.NOMOR_AJU IS NOT NULL 
            
            GROUP BY
            A.INVOICE_NO,
            A.NOMOR_AJU
            HAVING 
            SUM(cast (A.ARRIV_PLAN_NUMBER as NUMERIC(18,5)) ) >
            ISNULL((select SUM(D.RCV_IN) FROM wh_inv_mat_detail D WHERE
            D.INVOICE_NO = A.INVOICE_NO AND A.NOMOR_AJU = D.NOMOR_AJU
            ),0)

        ) A
        ");
        

        $arr_field = array(
            'A.VENDOR'=>'VENDOR',
            'A.NAMA_VENDOR'=>'NAMA_VENDOR',
            'A.NOMOR_AJU'=>'NOMOR_AJU',
            'A.TANGGAL_AJU'=>'TANGGAL_AJU',
            'A.NOMOR_DAFTAR'=>'NOMOR_DAFTAR',
            'A.TANGGAL_DAFTAR'=>'TANGGAL_DAFTAR',
            'A.INVOICE_NO'=>'INVOICE_NO',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->where(array_search($val['property'],$arr_field),$val['value']);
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
    function receiving_select_aju($param){
        
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_INV_MATERIAL_IN_SELECT_AJU
        @VMODULE=?,
        @VNOMOR_AJU=?
        ";
        $data = array(
            '@VMODULE' => $param['module'], 
            '@VNOMOR_AJU' =>  $param['nomor_aju']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        
        return json_encode($row);
    }
    function create_receiving($param){
        switch ($param["module"]) {
            case "coo":
                return $this->SP_INV_MATERIAL_IN_CREATE_COO($param);
                break;
            
            default:
              return false;
          }
        
    }
    function SP_INV_FG_IN($param){
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_INV_FG_IN
        @VUSERNAME=?,
        @VIN_DATE=?,
        @VMODULE=?,
        @VDATA=?
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'], 
            '@VIN_DATE' => $param['fgdate'], 
            '@VMODULE' => $param['module'], 
            '@VDATA' => ''
        );
        
        $result = $this->db->query($SQL_CALLSP, $data);
        // Periksa jumlah baris hasil query
        if ($result->num_rows() > 1) {
            $rows = $result->result_array();
            return json_encode($rows); 
        } else {
            $row = $result->row_array();
            return json_encode($row);
        }


    }
    function PROSES_SP_FG_GET_DOUBLECHECK($param){
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_FG_GET_DOUBLECHECK
        @VUSERNAME=?,
        @VMODULE=?,
        @VPRODDATE=?
        ";
        $data = array(
            '@VUSERNAME' => $param['VUSERNAME'], 
            '@VMODULE' => $param['module'], 
            '@VPRODDATE' =>  $param['proddate']
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();
        
        return json_encode($row );
    }
    function list_poly_header($param){
        $this->load->database();
        $this->db->select("
        format(A.[Date],'yyyy-MM-dd') as PROD_DATE,
        A.CV as CV,
        A.AssyCode as ASSYCODE,
        A.NameplateID as NAMEPLATE
        ");
        $this->db->from("wh_prod_header A");
        $this->db->where("A.PollyLabelId='". $param['polyno']  . "'");
        $arr_field = array(
            'A.PROD_DATE'=>'PROD_DATE',
            'A.ASSYCODE'=>'ASSYCODE',
            'A.CV'=>'CV',
            'A.NAMEPLATE'=>'NAMEPLATE'
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'],true);
            foreach ($keyval as $key =>$val ) {
                    $this->db->like(array_search($val['property'],$arr_field),$val['value']);
            }
        }

        
        $tempdb = clone $this->db;
        $count= $tempdb->count_all_results(); 
        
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
        $data = array(
                    'TotalRows' => $count,
                        'Rows' => $rows
                     );
        return json_encode($data );
    }
    function list_poly_detail($param){
        $this->load->database();
        $SQL = "
        SELECT 
        A.PROD_DATE,
        A.CV,
        A.ASSY_CODE,
        MAX(B.PART_NO) as PART_WH,
        A.PART_NO,
        A.QTY_BOM,
        MAX(B.SUMBER_DATA) as SUMBER_DATA,
        MAX(B.INVOICE_NO) as INVOICE_NO,
        MAX(B.BC_TYPE) as BC_TYPE,
        MAX(B.NOMOR_AJU) as NOMOR_AJU,
        MAX(B.TANGGAL_AJU) as TANGGAL_AJU,
        MAX(B.NOMOR_DAFTAR) as NOMOR_DAFTAR,
        MAX(B.TANGGAL_DAFTAR) as TANGGAL_DAFTAR
         FROM wh_prod_detail A
         LEFT JOIN wh_wip_detail_out B on A.PROD_DATE = B.OUT_DATE AND A.CV = B.ASSY_PRODUCTION AND A.PART_NO = B.MAPP_PARTNO
        WHERE
        A.PROD_DATE='".$param['PROD_DATE']."' AND 
        A.CV='".$param['CV']."' AND 
        A.ASSY_CODE='".$param['ASSYCODE']."'
        GROUP BY
        A.PROD_DATE,
        A.CV,
        A.ASSY_CODE,
        A.PART_NO,
        A.QTY_BOM
        ";
        
        $result = $this->db->query($SQL);
        $row = $result->result_array();
        
        return json_encode($row );
    }
    
}