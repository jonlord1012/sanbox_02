<?php
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;

require_once FCPATH . '../vendor/autoload.php';
class Msto_fg extends CI_Model {

    function read($param)
    {
        switch ($param["method"]) {
            case "read_data":
                return $this->read_data($param);
                break;
            case "read_list":
                return $this->read_list($param);
                break;
            case "read_detail":
                return $this->read_detail($param);
                break;
            case "edit":
                return $this->edit($param);
                break;
            case "get_detail":
                return $this->get_detail($param);
                break;
            case "read_aw_trn_sto_periode":
                return $this->read_aw_trn_sto_periode($param);
                break;
                
            case "read_aw_trn_sto_rm":
                return $this->read_aw_trn_sto_rm($param);
                break;
            case "save":
                return $this->save($param);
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
        STO_PERIODE, STO_DATE, MAX(IS_POSTED) AS IS_POSTED, FG_CODE , FG_NAME, COUNT(LOT_NO) as STO_QTY, MAX(UOM) AS UOM, LOCATION
        ");
        $this->db->from("AW_TRN_STO_FG A");
        $this->db->group_by(" STO_PERIODE, STO_DATE, FG_CODE, FG_NAME,  LOCATION");
        $this->db->where("FG_CODE IS NOT NULL ");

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

        $this->db->order_by("A.STO_DATE", "DESC");
        $query = $this->db->get();
        $rows = $query->result_array();
        #print_r($rows);
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function save($param) {
        
        $param = json_decode($param['data'],true);
        #$vdata = ($param['data']); 
        #print_r($param); 
        #die();
        $this->load->database(); 
        $vdata=array("STO_PERIODE" => ($param['STO_PERIODE']), "STO_DATE"=>($param['STO_DATE'])) ; 
        $this->db->insert("AW_TRN_STO_PERIODE", $vdata);
        if ($this->db->affected_rows() > 0) {
            $return = array( 
                'success' => 'true', 
                'message'=> 'Simpan data berhasil', 
            );
        }else {
            $return = array(
                'success' => 'false', 
                'message' => 'Simpan Data gagal', 
                'debug' => $this->db->last_query() ,
            );
        }

        return json_encode ($return); 

    }
    function edit($param)
    {
        $vdata = $param['data'];

        $this->load->database();
        $query = $this->db->get_where('AW_MST_FINISHGOOD', array(
            'CODEING' => $vdata['ARTICLE_CODE']
        ));
        $rows = $query->row_array();

        $query_items = $this->db->get_where('AW_MST_BOM_FG', array(
            'ARTICLE_CODE' => $vdata['ARTICLE_CODE'], 
            'RM_CODE IS NOT NULL'=> NULL, FALSE
        ));
        $rows_items = $query_items->result_array();

        $out = array(
            'success' => 'true',
            'message' => 'Data Ditampilkan',
            'data' => $rows,
            'items' => $rows_items
        );
        return json_encode($out);
    }
    function get_detail($param) 
    {
        $this->load->database(); 
        $query= $this->db->get_where('AW_TRN_STO_RM_DETAIL', 
                    array('STO_PERIODE'=> $param['STO_PERIODE'], 
                          'RM_CODE' => $param['RM_CODE'] ));
        $rows = $query->result_array(); 
        $out = array( 
            'success' => 'true', 
            'message'=> 'Data ditampilkan', 
            'Rows'=> $rows,
            'debug'=> $this->db->last_query(),
        );
        return json_encode($out);
    }

    function read_aw_trn_sto_periode($param){
        $this->load->database(); 
        $query= $this->db->get_where('AW_TRN_STO_PERIODE', 
                    array('IS_POSTED IS NULL'=> NULL, FALSE ));
        $rows = $query->result_array(); 
        $out = array( 
            'success' => 'true', 
            'message'=> 'Data ditampilkan', 
            'Rows'=> $rows,
            'debug'=> $this->db->last_query(),
        );
        return json_encode($out);
    }
    function read_aw_trn_sto_rm( $param ){
        $this->load->database();
        $query= $this->db->get_where('AW_TRN_STO_RM_DETAIL',
            array('STO_PERIODE'=> $param['STO_PERIODE'],
            ) );
        $rows = $query->result_array(); 
        $out = array(   
            'success'=> 'true',
            'message'=> 'Data ditampilkan',
            'Rows'=> $rows,
            'debug'=> $this->db->last_query(),
        );
        return json_encode($out);   
    }

    function save_data($param)
    {
        print_r($param);
        die();
        $this->load->database();
        $vdata = json_decode($param['data'], true);
        $sql = " EXEC SP_AW_TRN_STO_RM @VJSONDATA =?,  @VUSERNAME=? , @VIDCOMPANY = ?, @VPERIODE = ?, @VFILENAME= ? ; 
        ";
        $params = array(
            $param['item'],
            $param['VUSERNAME'],    
            $param['ID_COMPANY'],
            $vdata['period'],
            $param['filename'],
        );

        $query = $this->db->query($sql, $params);
        $result = $query->row_array();
        #print($this->db->last_query());
        $retme = $this->db->last_query();
        return ($retme);
    }

    function uploadfile($param)
    {
        if (isset($_FILES['myFile'])) {
            $file = $_FILES['myFile'];
            $filePrefix = 'STO_MAT'; 
            $datePrefix = date('ymdHis');
            $originalName = pathinfo($file['name'], PATHINFO_FILENAME);
            $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    
            $namaLampiran = "{$filePrefix}-{$datePrefix}-{$originalName}.{$extension}";
            $lokasiFolderPath = FCPATH . '../pabean/upload/sto/';
           # array_push($param, array('filename'=> 'test' ));
            $param['filename'] = $lokasiFolderPath.  $namaLampiran;
    
            if (!is_dir($lokasiFolderPath)) {
                mkdir($lokasiFolderPath, 0777, true);
            }
    
            if (move_uploaded_file($file['tmp_name'], $lokasiFolderPath . $namaLampiran)) {
                $retme = $this->save_data($param);
                $hasil = [
                    'success' => 'true',
                    'message' => 'Berhasil Menyimpan data', 
                    'debug'=> $retme 
                ];
              
            } else {
                $hasil = [
                    'success' => 'false',
                    'message' => 'Upload dokumen gagal'
                ];
            }
        } else {
            $hasil = [
                'success' => 'false',
                'message' => 'Upload dokumen gagal, file tidak ditemukan'
            ];
        }
    
        return json_encode($hasil);
    }    
}