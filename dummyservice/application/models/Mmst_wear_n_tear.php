<?php

use OpenSpout\Writer\Common\Creator\WriterEntityFactory;
use OpenSpout\Writer\Common\Creator\Style\StyleBuilder;
use Box\Spout\Writer\Common\Creator\Style\StyleBuilder as StyleStyleBuilder;
use Box\Spout\Writer\XLSX\Writer;

require_once FCPATH . '../vendor/autoload.php';


class Mmst_wear_n_tear extends CI_Model
{
    function read($param)
    {
        switch ($param["method"]) {
            case "read_in":
                return $this->read_in($param);
                break;
            case "read_list":
                return $this->read_list($param);
                break;
            default:
                return false;
        }
    }
    function read_in($param)
    {
        $this->load->database();
        $this->db->select("
            A.ID,
            A.NOMOR_HS,
            A.PART_NO,
            A.PART_SAPNO,
            A.PART_ALIAS,
            A.PART_GROUP,
            A.PART_CATEGORY,
            A.PART_TYPE,
            A.PART_NAME,
            A.BASE_PART,
            A.PART_DESCRIPTION,
            A.PART_CONSUMABLE,
            A.PART_UOM,
            A.PART_MIN_QTY,
            A.PART_SVC_LEVEL,
            A.RACK_NO,
            A.IS_BOM,
            A.IS_PARTLIST,
            A.IS_AUTO_OUT,            
            A.ID_COMPANY,
            A.PART_ALIAS,
            A.CREATE_USER,
            A.CREATE_DATE,
            A.UPDATE_USER,
            A.UPDATE_DATE, 
            A.PART_BOM, 
            A.RECEIVE_CONVERTION, 
            A.RECEIVE_UOM,
            A.FLAG02
            ", false);
        if ($param['ID_COMPANY'] == 'AW') {
            $this->db->from("AW_MST_WEAR_N_TEAR A");
        } else {
            $this->db->from("mst_part A");
        }
        $this->db->where("A.ID_COMPANY", $param['ID_COMPANY']);

        $arr_field = array(
            'A.NOMOR_HS' => 'NOMOR_HS',
            'A.PART_NO' => 'PART_NO',
            'A.PART_SAPNO' => 'PART_SAPNO',
            'A.PART_ALIAS' => 'PART_ALIAS',
            'A.PART_NAME' => 'PART_NAME',
            'A.PART_DESCRIPTION' => 'PART_DESCRIPTION',
            'A.PART_GROUP' => 'PART_GROUP',
            'A.PART_TYPE' => 'PART_TYPE',
            'A.BASE_PART' => 'A.BASE_PART',
            'A.RACK_NO' => 'RACK_NO',
            'A.FLAG02' => 'FLAG02'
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

        $this->db->order_by("A.ID", "DESC");
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }

    function read_list($param)
    {
        $this->load->database();
        $this->db->select("
            A.ID,
            A.NOMOR_HS,
            A.TARIF_BM,
            A.TARIF_CUKAI,
            A.TARIF_PPH,
            A.TARIF_PPN,
            A.TARIF_PPNBM,
            A.ID_COMPANY,
            A.CREATE_USER,
            A.CREATE_DATE,
            A.UPDATE_USER,
            A.UPDATE_DATE   
            ", false);
        if ($param['ID_COMPANY'] == 'AW') {
            $this->db->from("AW_MST_WEAR_N_TEAR A");
        } else {
            $this->db->from("mst_part A");
        }
        $this->db->where("A.ID_COMPANY", $param['ID_COMPANY']);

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

        $this->db->order_by("A.ID", "DESC");
        $query = $this->db->get();
        $rows = $query->result_array();
        $data = array(
            'TotalRows' => $count,
            'Rows' => $rows
        );
        return json_encode($data);
    }
    function create($param)
    {
        $vdata = json_decode($param['data'], true);
        $field = array(
            'PART_NO' => $vdata['PART_NO'],
            'PART_SAPNO' => $vdata['PART_SAPNO'],
            'PART_GROUP' => $vdata['PART_GROUP'],
            'PART_ALIAS' => $vdata['PART_ALIAS'],
            'BASE_PART' => $vdata['BASE_PART'],
            'NOMOR_HS' => $vdata['NOMOR_HS'],
            'PART_NAME' => $vdata['PART_NAME'],
            'PART_DESCRIPTION' => $vdata['PART_DESCRIPTION'],
            'PART_GROUP' => $vdata['PART_GROUP'],
            'PART_CATEGORY' => $vdata['PART_CATEGORY'],
            'PART_TYPE' => $vdata['PART_TYPE'],
            'PART_CONSUMABLE' => $vdata['PART_CONSUMABLE'],
            'PART_UOM' => $vdata['PART_UOM'],
            'PART_MIN_QTY' => $vdata['PART_MIN_QTY'],
            'PART_SVC_LEVEL' => $vdata['PART_SVC_LEVEL'],
            'RACK_NO' => $vdata['RACK_NO'],
            'IS_BOM' => $vdata['IS_BOM'],
            'IS_PARTLIST' => $vdata['IS_PARTLIST'],
            'IS_AUTO_OUT' => $vdata['IS_AUTO_OUT'],
            'ID_COMPANY' => $param['ID_COMPANY'],
            'CREATE_USER' => $param['VUSERNAME'],
            'PART_BOM' => $param['PART_UOM'],
            'RECEIVE_CONVERTION' => $param['RECEIVE_CONVERTION'],
            'RECEIVE_UOM' => $param['RECEIVE_UOM']
        );
        $this->load->database();
        $this->db->set('CREATE_DATE', 'getdate()', false);
        $tableName = '';
        if ($param['ID_COMPANY'] == 'AW') {
            $tableName = "AW_MST_WEAR_N_TEAR";
        } else {
            $tableName = "mst_part";
        }

        if (! $this->db->insert($tableName, array_filter($field))) {
            $out = array(
                'success' => false,
                'message' => 'Insert Data Failed'
            );
        } else {
            $out = array(
                'success' => 'true',
                'message' => 'Insert Data Success'
            );
        }
        return json_encode($out);
    }
    function update($param)
    {
        $vdata = json_decode($param['data'], true);
        $this->load->database();
        $field = array(
            'PART_NO' => $vdata['PART_NO'],
            'PART_SAPNO' => $vdata['PART_SAPNO'],
            'PART_GROUP' => $vdata['PART_GROUP'],
            'PART_ALIAS' => $vdata['PART_ALIAS'],
            'BASE_PART' => $vdata['BASE_PART'],
            'NOMOR_HS' => $vdata['NOMOR_HS'],
            'PART_NAME' => $vdata['PART_NAME'],
            'PART_DESCRIPTION' => $vdata['PART_DESCRIPTION'],
            'PART_GROUP' => $vdata['PART_GROUP'],
            'PART_CATEGORY' => $vdata['PART_CATEGORY'],
            'PART_TYPE' => $vdata['PART_TYPE'],
            'PART_CONSUMABLE' => $vdata['PART_CONSUMABLE'],
            'PART_UOM' => $vdata['PART_UOM'],
            'PART_MIN_QTY' => $vdata['PART_MIN_QTY'],
            'PART_SVC_LEVEL' => $vdata['PART_SVC_LEVEL'],
            'RACK_NO' => $vdata['RACK_NO'],
            'IS_BOM' => $vdata['IS_BOM'],
            'IS_PARTLIST' => $vdata['IS_PARTLIST'],
            'IS_AUTO_OUT' => $vdata['IS_AUTO_OUT'],
            'ID_COMPANY' => $param['ID_COMPANY'],
            'UPDATE_USER' => $param['VUSERNAME'],
        );
        $this->db->set('UPDATE_DATE', 'getdate()', false);
        if ($vdata['ID']) {
            $this->db->where('ID', $vdata['ID']);
        } elseif ($vdata['PART_ALIAS']) {
            $this->db->where('PART_ALIAS', $vdata['PART_ALIAS']);
        }

        $tableName = '';
        if ($param['ID_COMPANY'] == 'AW') {
            $tableName = "AW_MST_WEAR_N_TEAR";
        } else {
            $tableName = "mst_part";
        }
        if (!$this->db->update($tableName, $field)) {
            $out = array(
                'success' => false,
                'message' => 'Update Data Failed'
            );
        } else {
            $out = array(
                'success' => 'true',
                'message' => 'Update Data Success'
            );
        }
        return json_encode($out);
    }
    function delete($param)
    {
        $vdata = json_decode($param['data'], true);

        $this->load->database();
        $this->db->where('ID', $vdata);
        $tableName = '';
        if ($param['ID_COMPANY'] == 'AW') {
            $tableName = "AW_MST_WEAR_N_TEAR";
        } else {
            $tableName = "mst_part";
        }
        if (!$this->db->delete($tableName)) {
            $out = array(
                'success' => false,
                'message' => 'Delete Data Failed'
            );
        } else {
            $out = array(
                'success' => 'true',
                'message' => 'Delete Data Success'
            );
        }
        return json_encode($out);
    }
    function module_send($param, $spname)
    {
        $this->load->database();
        $vform = $param["data"];
        $SQL_CALLSP = "EXEC " . $spname . "
        @VMETHOD=?,
        @VDATA=?
        ";
        $data = array(
            '@VMETHOD' => $param["method"],
            '@VDATA' => json_encode($param["data"])
        );

        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();

        return json_encode($row);
    }
    function edit($param)
    {
        $this->load->database();

        $vdata = $param['data'];
        $tableName = '';
        if ($param['ID_COMPANY'] == 'AW') {
            $tableName = "AW_MST_WEAR_N_TEAR";
        } else {
            $tableName = "mst_part";
        }
        if ($vdata['ID']) {
            $query = $this->db->get_where($tableName, array(
                'ID' => $vdata['ID']
            ));
        }
        if ($vdata['PART_CODE']) {
            $query = $this->db->get_where($tableName, array(
                'PART_NO' => $vdata['PART_CODE']
            ));
        }

        $rows = $query->row_array();

        $query_items = $this->db->get_where('REFERENSI_POS_TARIF', array(
            'NOMOR_HS' => $rows['NOMOR_HS']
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

    function SP_AW_MST_SUPPLIER($param)
    {
        $this->load->database();
        $vform = $param["data"];
        $SQL_CALLSP = "EXEC SP_AW_MST_SUPPLIER
        @VDATA=?,
        @VUSERNAME=?,
        @VIDCOMPANY=?,
        @VMODE=?
        ";
        $data = array(
            '@VDATA' => $param["data"],
            '@VUSERNAME' => $param["VUSERNAME"],
            '@VIDCOMPANY' => $param["ID_COMPANY"],
            '@VMODE' => $param["mode"],
        );

        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();
        return json_encode($row);
    }
    function SP_AW_MST_WEAR_N_TEAR($param)
    {
        $this->load->database();
        $vform = $param["data"];
        $SQL_CALLSP = "EXEC SP_AW_MST_WEAR_N_TEAR
        @VDATA=?,
        @VUSERNAME=?,
        @VIDCOMPANY=?,
        @VMODE=?
        ";
        $data = array(
            '@VDATA' => $param["data"],
            '@VUSERNAME' => $param["VUSERNAME"],
            '@VIDCOMPANY' => $param["ID_COMPANY"],
            '@VMODE' => $param["mode"],
        );

        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();
        return json_encode($row);
    }

    function download_file($param)
    { {
            $this->load->database();
            $this->db->select("
             A.ID,
            A.NOMOR_HS,
            A.PART_NO,
            A.PART_SAPNO,
            A.PART_ALIAS,
            A.PART_GROUP,
            A.PART_CATEGORY,
            A.PART_TYPE,
            A.PART_NAME,
            A.BASE_PART,
            A.PART_DESCRIPTION,
            A.PART_CONSUMABLE,
            A.PART_UOM,
            A.PART_MIN_QTY,
            A.PART_SVC_LEVEL,
            A.RACK_NO,
            A.IS_BOM,
            A.IS_PARTLIST,
            A.IS_AUTO_OUT,            
            A.ID_COMPANY,
            A.PART_ALIAS,
            A.CREATE_USER,
            A.CREATE_DATE,
            A.UPDATE_USER,
            A.UPDATE_DATE, 
            A.PART_BOM, 
            A.RECEIVE_CONVERTION, 
            A.RECEIVE_UOM,
            A.FLAG02
    ", false);

            $this->db->from("AW_MST_WEAR_N_TEAR A");

            if (array_key_exists('filter', $param)) {
                $keyval = json_decode($param['filter'], true);
                foreach ($keyval as $key => $val) {
                    $this->db->like($val["property"], $val['value'], 'both');
                }
            }

            $query = $this->db->get();
            $rows = $query->result_array();

            $writer = WriterEntityFactory::createXLSXWriter();
            $date = new DateTime();
            $vfilename = "download_master_WEAR_N_TEAR_" . $date->format('Y_m_d_H_i_s') . ".xlsx";
            $outputFilePath = FCPATH . '../download/' . $vfilename;

            $writer->openToFile($outputFilePath);

            // Buat style untuk mencegah text wrapping
            $headerStyle = (new StyleBuilder())
                ->setFontBold() // Header bold
                ->setShouldWrapText(false) // Cegah text wrapping
                ->build();

            $dataStyle = (new StyleBuilder())
                ->setShouldWrapText(false) // Cegah text wrapping
                ->build();

            // Tulis header dengan style
            $headers = array_keys($rows[0]);
            $headerCells = [];
            foreach ($headers as $header) {
                $cell = WriterEntityFactory::createCell($header);
                $headerCells[] = $cell;
            }
            $writer->addRow(WriterEntityFactory::createRow($headerCells, $headerStyle));

            // Tulis data dengan style
            foreach ($rows as $rowData) {
                $rowCells = [];
                foreach ($rowData as $value) {
                    $cell = WriterEntityFactory::createCell($value);
                    $rowCells[] = $cell;
                }
                $writer->addRow(WriterEntityFactory::createRow($rowCells, $dataStyle));
            }

            $writer->close();

            $hasil = array(
                'success' => "true",
                'remark' => 'File Download',
                'filename' => 'download/' . $vfilename
            );
            return json_encode($hasil);
        }
    }
}