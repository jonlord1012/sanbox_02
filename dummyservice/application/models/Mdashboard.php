<?php
class Mdashboard extends CI_Model
{

    function read($param)
    {
        switch ($param["method"]) {
            case "portalfile":
                return $this->dashboard($param);
                break;
            case "no_scan_in":
                return $this->dashboard($param);
                break;
            case "no_exbc_stock":
                return $this->dashboard($param);
                break;
            case "no_exbc_sto_rm":
                return $this->dashboard($param);
                break;
            case "no_bom":
                return $this->dashboard($param);
                break;
            case "no_exbc_sto_fg":
                return $this->dashboard($param);
                break;
            case "no_exbc_sa":
                return $this->dashboard($param);
                break;
            case "read_portalfile":
                return $this->dashboard($param);
                break;
			case "unmapped_item":
                return $this->dashboard($param);
                break;
			case "outstanding_receipt":
                return $this->dashboard($param);
                break;
            case "no_bicc":
                return $this->dashboard($param);
                break;  
            case "no_bpb":
                return $this->dashboard($param);
                break;               
            default:
                return false;
        }
    }
    function dashboard($param)  {
        $this->load->database();
        $SQL_CALLSP = "EXEC SP_AW_XDASHBOARD
        @VMODULE=?
        ";
        $data = array(
            '@VMODULE' => $param['method'],
        );
        $result = $this->db->query($SQL_CALLSP, $data);
        $row = $result->row_array();


        return ($row['data']);
    }
}