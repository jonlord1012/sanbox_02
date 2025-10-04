<?php
class Mmst_fg_bom_aw extends CI_Model
{

    function read($param)
    {
        switch ($param["method"]) {
            case "read_data":
                return $this->read_data($param);
                break;
            case "update":
                return $this->update($param);
                break;
            case "edit":
                return $this->edit($param);
                break;
            case "part_for_bom":
                return $this->part_for_bom($param);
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
            A.ARTICLE_CODE,
            A.FG_NAME,
            A.KINDSIZE,
            A.KIND,
            A.IS_ACTIVE,
            A.CREATE_DATE, 
            A.CREATE_USER, 
            A.UPDATE_DATE, 
            A.UPDATE_USER
        ");
        $this->db->from("AW_MST_BOM_FG A");
        $this->db->where("A.RM_CODE IS NOT NULL ");
        $this->db->group_by("A.ARTICLE_CODE, A.FG_NAME, A.KINDSIZE, A.KIND, A.IS_ACTIVE, A.CREATE_DATE, A.CREATE_USER, A.UPDATE_DATE, A.UPDATE_USER");

        if (array_key_exists('keywhere', $param)) {
            $keyval = json_decode($param['keywhere'], true);
            foreach ($keyval as $key => $val) {
                switch ($val['operator']) {
                    case "NOT":
                        $this->db->where($val['property'] . " <> ", $val['value']);
                        break;
                    case "SAME":
                        $this->db->where($val['property'], $val['value']);
                        break;
                    case "KECIL":
                        $this->db->where($val['property'] . '<=', $val['value']);
                        break;
                }
            }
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

        if (array_key_exists('limit', $param)) {
            $this->db->limit($param['limit'], $param['start']);
        }

        $this->db->order_by("A.ARTICLE_CODE", "DESC");
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function edit($param)
    {
        $vdata = $param['data'];
        $rows = [];
        $this->load->database();
        $query = $this->db->get_where('AW_MST_FINISHGOOD', array(
            'CODEING' => $vdata['ARTICLE_CODE']
        ));
        $rows = $query->row_array();

        $query_items = $this->db->get_where('VW_AW_MST_BOM_FG', array(
            'ARTICLE_CODE' => $vdata['ARTICLE_CODE'],
            'RM_CODE IS NOT NULL' => NULL,
            'QTY > 0' => null,
            FALSE
        ));
        $rows_items = $query_items->result_array();
        $myid = ["MYID" => $rows_items[0]['MYID']];
        $rows = $rows ?? $rows = ["CODEING" => "TIDAK ADA DI MASTER", "MYID" => $rows_items[0]['MYID']];


        $out = array(
            'success' => 'true',
            'message' => 'Data Ditampilkan',
            'data' => $rows,
            'items' => $rows_items,
            'debug' => $this->db->last_query()
        );
        return json_encode($out);
    }

    function update($param)
    {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_MST_BOM_FG
        @VDATA=?,
        @VUSERNAME=?,
        @VIDCOMPANY=?,
        @VMODE=?
        ";
        $sp_params = array(
            '@VDATA' => $param['data'],
            '@VUSERNAME' => $param['VUSERNAME'],
            '@VIDCOMPANY' => $param['ID_COMPANY'],
            '@VMODE' => $param['mode'],
        );
        $result = $this->db->query($SQL_CALLSP, $sp_params);
        $row = $result->row_array();

        return json_encode($row);
    }

    function part_for_bom($param)
    {
        $this->load->database();
        $this->db->select('*');
        $this->db->from('VW_AW_MST_PART_FOR_BOM');

        if (array_key_exists('keywhere', $param)) {
            $keyval = json_decode($param['keywhere'], true);
            foreach ($keyval as $key => $val) {
                switch ($val['operator']) {
                    case "NOT":
                        $this->db->where($val['property'] . " <> ", $val['value']);
                        break;
                    case "SAME":
                        $this->db->where($val['property'], $val['value']);
                        break;
                    case "KECIL":
                        $this->db->where($val['property'] . '<=', $val['value']);
                        break;
                }
            }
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
}