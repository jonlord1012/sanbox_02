<?php
class Mtracing_dokumen_23kurir extends CI_Model {

  function read($param){
    $method = $param['method'];
    return $this->$method($param);
  }
  function sumberdata($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'upload_23kurir_detail'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'upload_23kurir_detail'
        );

        return json_encode($hasil); 
  }
  function upload_23kurir_detail($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'INVOICE_NO'=> $vdata['INVOICE_NO']
    );

    $this->db->from("upload_23kurir_detail");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcheader($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_header'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_header'
        );

        return json_encode($hasil); 
  }
  function tr_bc_header($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_header");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcentitas($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_entitas'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_entitas'
        );

        return json_encode($hasil); 
  }
  function tr_bc_entitas($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_entitas");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcdokumen($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_dokumen'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_dokumen'
        );

        return json_encode($hasil); 
  }
  function tr_bc_dokumen($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_dokumen");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcpengangkut($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_pengangkut'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_pengangkut'
        );

        return json_encode($hasil); 
  }
  function tr_bc_pengangkut($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_pengangkut");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bckemasan($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_kemasan'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_kemasan'
        );

        return json_encode($hasil); 
  }
  function tr_bc_kemasan($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_kemasan");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bckontainer($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_kontainer'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_kontainer'
        );

        return json_encode($hasil); 
  }
  function tr_bc_kontainer($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_kontainer");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcbarang($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_detail'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_detail'
        );

        return json_encode($hasil); 
  }
  function tr_bc_detail($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_detail");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcbarangtarif($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_barang_tarif'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_barang_tarif'
        );

        return json_encode($hasil); 
  }
  function tr_bc_barang_tarif($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_barang_tarif");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcbarangdokumen($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_barang_dokumen'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_barang_dokumen'
        );

        return json_encode($hasil); 
  }
  function tr_bc_barang_dokumen($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_barang_dokumen");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcbahanbaku($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_bahan_baku'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_bahan_baku'
        );

        return json_encode($hasil); 
  }
  function tr_bc_bahan_baku($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_bahan_baku");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcbahanbakutarif($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_bahan_baku_tarif'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_bahan_baku_tarif'
        );

        return json_encode($hasil); 
  }
  function tr_bc_bahan_baku_tarif($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_bahan_baku_tarif");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcbahanbakudokumen($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_bahan_baku_dokumen'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_bahan_baku_dokumen'
        );

        return json_encode($hasil); 
  }
  function tr_bc_bahan_baku_dokumen($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_bahan_baku_dokumen");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcpungutan($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_pungutan'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_pungutan'
        );

        return json_encode($hasil); 
  }
  function tr_bc_pungutan($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_pungutan");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function bcjaminan($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'tr_bc_jaminan'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'tr_bc_jaminan'
        );

        return json_encode($hasil); 
  }
  function tr_bc_jaminan($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("tr_bc_jaminan");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisaheader($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_HEADER'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_HEADER'
        );

        return json_encode($hasil); 
  }
  function CEISA40_HEADER($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_HEADER");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisaentitas($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_ENTITAS'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_ENTITAS'
        );

        return json_encode($hasil); 
  }
  function CEISA40_ENTITAS($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_ENTITAS");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisadokumen($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_DOKUMEN'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_DOKUMEN'
        );

        return json_encode($hasil); 
  }
  function CEISA40_DOKUMEN($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_DOKUMEN");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisapengangkut($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_PENGANGKUT'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_PENGANGKUT'
        );

        return json_encode($hasil); 
  }
  function CEISA40_PENGANGKUT($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_PENGANGKUT");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisakemasan($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_KEMASAN'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_KEMASAN'
        );

        return json_encode($hasil); 
  }
  function CEISA40_KEMASAN($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_KEMASAN");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisakontainer($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_KONTAINER'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_KONTAINER'
        );

        return json_encode($hasil); 
  }
  function CEISA40_KONTAINER($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_KONTAINER");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisabarang($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_BARANG'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_BARANG'
        );

        return json_encode($hasil); 
  }
  function CEISA40_BARANG($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_BARANG");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisabarangtarif($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_BARANG_TARIF'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_BARANG_TARIF'
        );

        return json_encode($hasil); 
  }
  function CEISA40_BARANG_TARIF($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_BARANG_TARIF");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisabarangdokumen($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_BARANG_DOKUMEN'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_BARANG_DOKUMEN'
        );

        return json_encode($hasil); 
  }
  function CEISA40_BARANG_DOKUMEN($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_BARANG_DOKUMEN");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisabarangentitas($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_BARANG_PEMILIK'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_BARANG_PEMILIK'
        );

        return json_encode($hasil); 
  }
  function CEISA40_BARANG_PEMILIK($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_BARANG_PEMILIK");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisabahanbaku($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_BAHAN_BAKU'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_BAHAN_BAKU'
        );

        return json_encode($hasil); 
  }
  function CEISA40_BAHAN_BAKU($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_BAHAN_BAKU");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisabahanbakutarif($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_BAHAN_BAKU_TARIF'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_BAHAN_BAKU_TARIF'
        );

        return json_encode($hasil); 
  }
  function CEISA40_BAHAN_BAKU_TARIF($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_BAHAN_BAKU_TARIF");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisabahanbakudokumen($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_BAHAN_BAKU_DOKUMEN'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_BAHAN_BAKU_DOKUMEN'
        );

        return json_encode($hasil); 
  }
  function CEISA40_BAHAN_BAKU_DOKUMEN($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_BAHAN_BAKU_DOKUMEN");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisapungutan($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_PUNGUTAN'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_PUNGUTAN'
        );

        return json_encode($hasil); 
  }
  function CEISA40_PUNGUTAN($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_PUNGUTAN");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisajaminan($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_JAMINAN'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_JAMINAN'
        );

        return json_encode($hasil); 
  }
  function CEISA40_JAMINAN($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_JAMINAN");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisabankdevisa($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_BANKDEVISA'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_BANKDEVISA'
        );

        return json_encode($hasil); 
  }
  function CEISA40_BANKDEVISA($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_BANKDEVISA");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function ceisakesiapanbarang($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'CEISA40_KESIAPANBARANG'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'CEISA40_KESIAPANBARANG'
        );

        return json_encode($hasil); 
  }
  function CEISA40_KESIAPANBARANG($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'EDS_NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("CEISA40_KESIAPANBARANG");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function whin($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'wh_inv_detail'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'wh_inv_detail'
        );

        return json_encode($hasil); 
  }
  function wh_inv_detail($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("wh_inv_detail");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function whout($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'wh_inv_detail_out'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'wh_inv_detail_out'
        );

        return json_encode($hasil); 
  }
  function wh_inv_detail_out($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("wh_inv_detail_out");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function wipin($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'wh_wip_in'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'wh_wip_in'
        );

        return json_encode($hasil); 
  }
  function wh_wip_in($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("wh_wip_in");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
  function wipout($param){
    $vdata = json_decode($param['vdata'],true);

    $this->load->database();
        $SQL_COLUMN = "
        SELECT 
        COLUMN_NAME,
        CASE 
          WHEN DATA_TYPE ='decimal' THEN 'float'
          WHEN DATA_TYPE like '%int%' THEN 'float'
          WHEN DATA_TYPE='numeric' THEN 'float'
          ELSE 'string'
        END as NTYPE_DATA
        FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_NAME = 'wh_wip_detail_out'
        ORDER BY ORDINAL_POSITION;
        ";
        $result = $this->db->query($SQL_COLUMN);
        $column = $result->result_array();
        $hasil = array(
          'column' => $column,
          'tablename'=>'wh_wip_detail_out'
        );

        return json_encode($hasil); 
  }
  function wh_wip_detail_out($param){
    $vdata = json_decode($param['vdata'],true);
    $this->load->database();
    $this->db->select("
            *
    ");

    $data_filter = array(
      'NOMOR_AJU'=> $vdata['NOMOR_AJU']
    );

    $this->db->from("wh_wip_detail_out");
    $this->db->where($data_filter);


    if (array_key_exists('filter', $param)) {
        $keyval = json_decode($param['filter'],true);
        foreach ($keyval as $key =>$val ) {
                $this->db->like($val["property"],$val['value'], 'both');
        }        
    }

    if (array_key_exists('sort', $param)) {
        $keyval = json_decode($param['sort'],true);
        foreach ($keyval as $key =>$val ) {
                //$valproperty = $val["property"];
                //$key = array_search($valproperty, array_column($vdefinition, "name"));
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
}