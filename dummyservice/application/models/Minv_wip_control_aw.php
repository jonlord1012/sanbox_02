<?php
class Minv_wip_control_aw extends CI_Model
{

    function read($param)
    {
        switch ($param["method"]) {
            case "read_control":
                return $this->read_control($param);
                break;
            case "read_mutasi_stock":
                return $this->read_mutasi_stock($param);
                break;
            case "stockitem_bydocument":
                return $this->stockitem_bydocument($param);
                break;
            case "stockitem_receipt_in":
                return $this->stockitem_receipt_in($param);
                break;
            case "stockitem_out":
                return $this->stockitem_out($param);
                break;
            case "read_selling_header":
                return $this->read_selling_header($param);
                break;
            case "memo_selling_byitem":
                return $this->memo_selling_byitem($param);
                break;
            case "read_scrap_header":
                return $this->read_scrap_header($param);
                break;
            case "memo_scrap_byitem":
                return $this->memo_scrap_byitem($param);
                break;
            case "read_outreceiving_header":
                return $this->read_outreceiving_header($param);
                break;
            case "outreceiving_byitem":
                return $this->outreceiving_byitem($param);
                break;
            case "read_stock_itempending":
                return $this->read_stock_itempending($param);
                break;
            case "list_bom":
                return $this->list_bom($param);
                break;
            case "list_production":
                return $this->list_production($param);
                break;
            case "list_production_detail":
                return $this->list_production_detail($param);
                break;
            case "bchistory_header":
                return $this->bchistory_header($param);
                break;
            case "bchistory_detail":
                return $this->bchistory_detail($param);
                break;
            case "list_calculate":
                return $this->list_calculate($param);
                break;
            default:
                return false;
        }
    }
    function read_control($param)
    {
        $this->load->database();
        $this->db->select("
            MODE_CATEGORY,MODE_CODE,MODE_NAME,VAL1 as MODE_CONTROL
        ");
        $this->db->from("a_matrix");

        $this->db->where("
        MODE_CATEGORY='inv_wip_control_aw'
        ");

        $this->db->order_by("MODE_SHORT");

        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function read_mutasi_stock($param)
    {
        $this->load->database();
        $this->db->select("
        A.PART_NO AS MAPP_PARTNO,
        B.PART_NAME,
        B.PART_GROUP,
        B.PART_CATEGORY,
        B.PART_TYPE,
        SUM(A.QTY_IN) as IN_QTY,
        SUM(A.QTY_OUT) as OUT_QTY,
        SUM(A.SISA_QTY) as STOCK_QTY
        ");
        $this->db->from("VW_AW_RM_STOCK_WIP A");
        $this->db->join("AW_MST_PART B", "A.PART_NO = B.PART_NO", "left");

        $this->db->group_by("
            A.PART_NO,
            B.PART_NAME,
            B.PART_GROUP,
            B.PART_CATEGORY,
            B.PART_TYPE
        ");

        $arr_field = array(
            'A.PART_NO' => 'MAPP_PARTNO',
            'B.PART_NAME' => 'PART_NAME',
            'B.PART_GROUP' => 'PART_GROUP',
            'B.PART_CATEGORY' => 'PART_CATEGORY',
            'B.PART_TYPE' => 'PART_TYPE'
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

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
            'TotalRows' => $count,
            'Rows' => $rows
        );
        #die($this->db->last_query());
        return json_encode($data);
    }

    function stockitem_bydocument($param)
    {
        $this->load->database();
        $query = $this->db->query("
        SELECT * FROM VW_WIP_STOCK_AW_WITH_BC2 A
        WHERE
        A.MAPP_PARTNO='" . $param['MAPP_PARTNO'] . "'
        AND 
        A.SISA_QTY>0
        ");
        $rows = $query->result_array();
        return json_encode($rows);
    }
    function stockitem_receipt_in($param)
    {
        $this->load->database();
        $query = $this->db->query("
        SELECT 
        format(A.TRANSDATE,'yyyy') as RECEIPT_TAHUN,
        format(A.TRANSDATE,'yyyy-MM') as RECEIPT_BULAN,
        A.MAPP_PARTNO,
        SUM(A.IN_QTY) as RECEIPT_QTY
        FROM AW_TRN_WIP_DETAIL_IN A
        
        WHERE
        A.PART_NO='" . $param['MAPP_PARTNO'] . "'
        GROUP BY
        format(A.TRANSDATE,'yyyy'),
        format(A.TRANSDATE,'yyyy-MM'),
        A.MAPP_PARTNO
        ");
        $rows = $query->result_array();
        return json_encode($rows);
    }
    function stockitem_out($param)
    {
        $this->load->database();
        $query = $this->db->query("
        SELECT 
        format(A.OUT_DATE,'yyyy') as OUT_TAHUN,
        format(A.OUT_DATE,'yyyy-MM') as OUT_BULAN,
        A.PART_NO,
        SUM(CASE WHEN A.OUT_KATEGORI='FG SUPPLY' THEN A.OUT_QTY ELSE 0 END ) as OUT_TOFG,
        SUM(CASE WHEN A.OUT_KATEGORI='MEMO SCRAP' THEN A.OUT_QTY ELSE 0 END ) as OUT_TOSCRAP,
        SUM(CASE WHEN A.OUT_KATEGORI='MEMO SELLING' THEN A.OUT_QTY ELSE 0 END ) as OUT_TOSELLING,
        SUM(A.OUT_QTY) as OUT_TOTAL
        FROM AW_TRN_WIP_DETAIL_OUT A
        WHERE
        A.PART_NO='" . $param['MAPP_PARTNO'] . "'
        GROUP BY
        format(A.OUT_DATE,'yyyy'),
        format(A.OUT_DATE,'yyyy-MM'),
        A.PART_NO
        ");
        $rows = $query->result_array();
        return json_encode($rows);
    }
    function bchistory_header($param)
    {
        $this->load->database();
        $this->db->select("
        A.INVOICE_NO,
        ISNULL(A.MAPP_PARTNO, A.PART_NO) AS MAPP_PARTNO,
        SUM(A.IN_QTY) as WIN_QTY,
        A.BC_TYPE,
        A.NOMOR_AJU,
        A.TANGGAL_AJU,
        A.NOMOR_DAFTAR,
        A.TANGGAL_DAFTAR
        ");
        $this->db->from("
        AW_TRN_WIP_DETAIL_IN A
        ");
        $this->db->where("(ISNULL(A.MAPP_PARTNO, A.PART_NO) IN (SELECT DISTINCT RM_CODE FROM VW_AW_MST_BOM_FG) or A.PART_NO='VA001')");
        $this->db->group_by(
            "
                A.INVOICE_NO,
                ISNULL(A.MAPP_PARTNO, A.PART_NO) ,
                A.BC_TYPE,
                A.NOMOR_AJU,
                A.TANGGAL_AJU,
                A.NOMOR_DAFTAR,
                A.TANGGAL_DAFTAR
            "
        );
        $arr_field = array(
            'A.INVOICE_NO' => 'INVOICE_NO',
            'ISNULL(A.MAPP_PARTNO, A.PART_NO)' => 'MAPP_PARTNO',
            'A.SUMBER_DATA' => 'SUMBER_DATA',
            'A.BC_TYPE' => 'BC_TYPE',
            'A.NOMOR_AJU' => 'NOMOR_AJU',
            'A.TANGGAL_AJU' => 'TANGGAL_AJU',
            'A.NOMOR_DAFTAR' => 'NOMOR_DAFTAR',
            'A.TANGGAL_DAFTAR' => 'TANGGAL_DAFTAR'
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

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
            'TotalRows' => $count,
            'Rows' => $rows,
            'DEBUG' => $this->db->last_query(),
        );
        return json_encode($data);
    }
    function bchistory_detail($param)
    {
        $this->load->database();
        $this->db->select("
        A.OUT_KATEGORI,
        A.ARTICLE_CODE,
        A.FG_NAME AS STOCK_NAME,
        SUM(A.OUT_QTY) as OUT_QTY,
        max(A.OUT_DATE) AS OUT_DATE, 
        SUM(A.QTY_LOT) AS TOTAL_LOT, 
        MAX(A.PART_UOM) AS PART_UOM, 
        MAX(A.RECEIVE_CONVERTION) AS RECEIVE_CONVERTION, 
        (MAX(A.JUMLAH_SATUAN) * MAX(A.RECEIVE_CONVERTION)) -  MAX(B.OUT_PER_AJU) AS SISA_QTY


        ");
        $this->db->from("
        VW_AW_TRN_WIP_DETAIL_OUT A
        ");
        $this->db->join(
            "
        (SELECT DISTINCT SUM(OUT_QTY) AS OUT_PER_AJU , NOMOR_AJU, PART_NO FROM VW_AW_TRN_WIP_DETAIL_OUT GROUP BY NOMOR_AJU, PART_NO) B",
            "A.NOMOR_AJU = B.NOMOR_AJU AND A.PART_NO = B.PART_NO",
            "LEFT",
        );
        $this->db->where(
            "
            A.INVOICE_NO='" . $param['INVOICE_NO'] . "' AND
            A.MAPP_PARTNO='" . $param['MAPP_PARTNO'] . "'
            "
        );
        $this->db->group_by(
            "
            A.OUT_KATEGORI,
            A.ARTICLE_CODE,
            A.FG_NAME 
            "
        );
        $arr_field = array(
            'A.OUT_KATEGORI' => 'OUT_KATEGORI',
            'A.ARTICLE_CODE' => 'ARTICLE_CODE',
            'A.FG_NAME' => 'STOCK_NAME',
            'A.OUT_DATE' => 'OUT_DATE',
            'A.MAPP_PARTNO' => 'MAPP_PARTNO'
        );


        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function list_production($param)
    {
        $this->load->database();
        $this->db->select("
        format(A.PROD_DATE,'yyyy-MM-dd') as PROD_DATE,
        A.ARTICLE_CODE as ARTICLE_CODE,
        A.RECEIVE_LOT_NO,
        COUNT(*) as QTY
        ");
        $this->db->from("
            AW_TRN_FG_IN A
        ");
        $this->db->group_by("
        A.PROD_DATE,A.ARTICLE_CODE, A.RECEIVE_LOT_NO
        ");
        $this->db->where("
            A.PROD_DATE = '" . $param['from_date'] . "'
        ");
        $arr_field = array(
            'A.PROD_DATE' => 'PROD_DATE',
            'A.RECEIVE_LOT_NO' => 'NAMEPLATE',
            'A.ARTICLE_CODE' => 'ARTICLE_CODE',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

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
        #print($this->db->last_query()) ;
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function list_production_detail($param)
    {
        $this->load->database();
        $this->db->select("
        A.MAPP_PARTNO AS PART_NO,A.QTY,A.ARTICLE_CODE,A.QTY_LOT,A.QTY_BOM,B.OUT_QTY,
        B.WIP_IN_DATE,B.INVOICE_NO,
        B.BC_TYPE,B.SUMBER_DATA,B.NOMOR_AJU,B.TANGGAL_AJU,B.NOMOR_DAFTAR,B.TANGGAL_DAFTAR
        ");
        $this->db->from("AW_TRN_PROD_DETAIL A");
        $this->db->join("AW_TRN_WIP_DETAIL_OUT B", " cast(A.PROD_DATE as date) = B.OUT_DATE AND A.MAPP_PARTNO = B.MAPP_PARTNO AND A.ARTICLE_CODE = B.ARTICLE_CODE ", "left");

        $this->db->where("
            cast(A.PROD_DATE as date) ='" . $param['from_date'] . "' 
            AND A.ARTICLE_CODE IN (SELECT DISTINCT ARTICLE_CODE FROM AW_TRN_FG_IN WHERE PROD_DATE ='" . $param['from_date'] . "' ) 
        ");


        $arr_field = array(
            'A.PROD_DATE' => 'PROD_DATE',
            'A.ARTICLE_CODE' => 'ARTICLE_CODE',
            'A.PART_NO' => 'PART_NO',
            'B.WIP_IN_DATE' => 'WIP_IN_DATE',
            'B.INVOICE_NO' => 'INVOICE_NO',
            'B.SUMBER_DATA' => 'SUMBER_DATA',
            'B.BC_TYPE' => 'BC_TYPE',
            'B.NOMOR_AJU' => 'NOMOR_AJU',
            'B.TANGGAL_AJU' => 'TANGGAL_AJU',
            'B.NOMOR_DAFTAR' => 'NOMOR_DAFTAR',
            'B.TANGGAL_DAFTAR' => 'TANGGAL_DAFTAR'
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                $this->db->order_by($val["property"], $val['direction']);
            }
        } else {
            $this->db->order_by('ARTICLE_CODE ASC , A.MAPP_PARTNO ASC');
        }

        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        #print($this->db->last_query()) ;
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows,
            'DEBUG' => $this->db->last_query(),
        );
        return json_encode($data);
    }

    function list_calculate($param)
    {
        $this->load->database();
        $this->db->select("
            ARTICLE_CODE, 
            INVOICE_NO, 
            OUT_DATE, 
            MAPP_PARTNO, 
            SUM(QTY_LOT) AS QTY_LOT , 
            SUM(OUT_QTY) AS QTY_CONSUMED, 
            ISNULL(B.PART_NAME, 'COPPER') AS PART_NAME , 
            C.STOCKNM
        ");
        $this->db->from("AW_TRN_WIP_DETAIL_OUT");
        $this->db->join(" AW_MST_PART B ", " MAPP_PARTNO = B.PART_NO  ", "left");
        $this->db->join(" AW_MST_FINISHGOOD C ", " ARTICLE_CODE = C.CODEING  ", "left");
        $this->db->where("
            NOMOR_AJU IS NULL AND INVOICE_NO IS NULL 
        ");
        $this->db->group_by("
        OUT_DATE, 
        MAPP_PARTNO,
        INVOICE_NO, 
        ARTICLE_CODE,          
        STOCKNM, 
        ISNULL(B.PART_NAME, 'COPPER') ");




        $arr_field = array(
            'ARTICLE_CODE' => 'ARTICLE_CODE',
            'INVOICE_NO' => 'INVOICE_NO',
            'STOCKNM' => 'STOCKNM',
            "ISNULL(B.PART_NAME, 'COPPER')" => 'PART_NAME',
            'OUT_DATE' => 'OUT_DATE',
            'MAPP_PARTNO' => 'MAPP_PARTNO',
            'SUM(QTY_LOT)' => 'QTY_LOT',
            'SUM(OUT_QTY)' => 'QTY_CONSUMED',
        );
        if (array_key_exists('filter', $param)) {
            $keyval = json_decode($param['filter'], true);
            foreach ($keyval as $key => $val) {
                $this->db->like(array_search($val['property'], $arr_field), $val['value']);
            }
        }

        $tempdb = clone $this->db;
        $count = $tempdb->count_all_results();

        if (array_key_exists('sort', $param)) {
            $keyval = json_decode($param['sort'], true);
            foreach ($keyval as $key => $val) {
                $this->db->order_by($val["property"], $val['direction']);
            }
        } else {
            $this->db->order_by("OUT_DATE", "ASC");
        }
        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $query = $this->db->get();
        #print($this->db->last_query()) ;
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
}