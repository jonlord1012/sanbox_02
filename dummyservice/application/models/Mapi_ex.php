<?php
class Mapi_ex extends CI_Model
{
   public function __construct()
   {

      parent::__construct();
      // $this->db->_protect_identifiers = FALSE;
   }

   function process_upload_form($param)
   {

      $this->load->database();
      $SQL_CALLSP = "
        EXEC manuaL_process____SP_SYNC_FROM_PORTAL40_FILES";

      $result = $this->db->query($SQL_CALLSP);

      return;
   }
}