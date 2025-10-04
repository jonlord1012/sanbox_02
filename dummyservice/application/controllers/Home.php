<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Home extends MY_Controller {
    public function index(){
        echo "haloo";
    }
    public function module(){
        $module= $this->uri->segment(3);
        $model= 'M'.$this->uri->segment(3);
        
        $this->load->model($model);
        $dtinput = array_merge($this->input->post(NULL, TRUE), $this->input->get(NULL, TRUE));
        $validate =json_decode($dtinput['validate'],true);
        $xaction= $validate["xfunction"];

        $data = $this->$model->$xaction($dtinput);
        print($data);
    }
    public function api(){
        $this->load->model('Mconfigkey');
        $hasil = $this->Mconfigkey->checktoken();
        $vtoken = json_decode($hasil,true);
        
        if($vtoken['success']=='false'){
            print($hasil);
            return false;
        }
        $module= $this->uri->segment(3);
        $moduleview = $this->uri->segment(4);
        $model= 'M'.$this->uri->segment(3);
        $this->load->model($model);

        $xaction= 'read';
        $dtinput='';
        if($this->uri->segment(5)){
            $xaction = $this->uri->segment(5);
            $json = file_get_contents('php://input');
            $dtinput = json_decode($json,true);
        }else{
            if($module !== $moduleview ){
                $dtinput = array_merge($this->input->post(NULL, TRUE), $this->input->get(NULL, TRUE));
                $xaction = 'read';
            }else{
                $json = file_get_contents('php://input');
                $dtinput = json_decode($json,true);
                $xaction = $dtinput['method'];
            }
        }
        $dtinput = array_merge($dtinput,array(
            'VUSERNAME'=>$vtoken['data']['VUSERNAME'],
            'ID_COMPANY'=>$vtoken['data']['ID_COMPANY']
        ));

        $data = $this->$model->$xaction($dtinput);
        print($data);
    }
    public function auth(){
        $json = file_get_contents('php://input');
        $dtinput = json_decode($json,true);
        $this->load->model('Mauth');
        $data = $this->Mauth->main($dtinput);
        
        print($data);
    }
    public function reload(){
        $this->load->model('Mconfigkey');
        $hasil = $this->Mconfigkey->checktoken();
        $vtoken = json_decode($hasil,true);
        $out = array();
        if($vtoken['success']=='false'){
            print ($hasil);
        }else{
            $out = array(
                'success'=>'true',
                'message'=>'Token Ok'
            );
            print (json_encode($out));
        }
    }
    public function direct() {
        if (isset($_GET["module"])) {
            $module = str_replace("-", "", $_GET['module']);
            $param = $_GET["param"];
            #print  ($module. $param) ; 
            $param = array("module" => $module, "param" => $param);
            $this->load->model("$module");
            $x = $this->$module->fix_data($param) ; 
            $this->load->file(APPPATH.'controllers/PortalApi.php', false);
            $Api = new PortalApi();
            $myData=array();
            $a = 1 ;
            
            $manualData =array("KODEDOKUMEN"=>'41', "NOMORAJU"=>"00004101061820240531500223"); 
            $this->var_dump_pre($Api->testDownload($manualData)); 
/*

            foreach($x as $data=>$val){
                $myData= array("KODEDOKUMEN"=>$val["KODEDOKUMEN"], "NOMORAJU"=>$val["NOMORAJU"]); 
                $this->var_dump_pre($Api->testDownload($myData). 'nomor Aju : '. $val["NOMORAJU"]); 
                $a = $a+1 ; 
             
                #if ($a % 10 == 0 ) {
                #    print "sleeping ...";
                #    sleep (5); 
                #}
                
               #$this->var_dump_pre($myData) ;
              #print $a ; 
            }
            */
            #print $a ; 
            #print_r ($a); // 15034002559920240418500323 
           # $this->var_dump_pre($myData) ;
            return ; 
        }

        print "no param";
    }
    function var_dump_pre($mixed = null)
    {
        echo '<pre>';
        var_dump($mixed);
        echo '</pre>';
        return ;
    }
	public function openDownload()
	{
		$base_dir = 'C:/apps/pemi/dummyservice/assets/downloadable/';
		$files = array_diff(scandir($base_dir), ['.', '..']);
		if (isset($_GET['file'])) {
			$file = $_GET['file'];
			$filepath = $base_dir . $file;
			if (file_exists($filepath)) { 
			header('Content-Type: application/octet-stream');
			header('Content-Disposition: attachment; filename="' . basename($filepath) . '"');
			readfile($filepath);
			exit;
			} else 
				die( "no file") ; 
		}
		echo "<h1>Files:</h1><ul>";
        foreach ($files as $file) {
			$real_file = ("?file=". urlencode($file)); 
            echo "<li><a href='$real_file'>$file</a></li>";
        }
        echo "</ul>";
		
		$test_path = FCPATH . 'assets/downloadable/PABEAN_AW_DAILY.7z';
die("File exists? " . (file_exists($test_path) ? "YES" : "NO") . 
    " at: " . $test_path);
		

	}
	public function get_file($filename)
	{
		   $file = $_GET['file']; // Get filename from URL
			$filepath = FCPATH . 'assets/downloadable/' . $file; // Path to file

			// FORCE DOWNLOAD (No checks, just send the file)
			header('Content-Type: application/octet-stream');
			header('Content-Disposition: attachment; filename="' . $file . '"');
			readfile($filepath);
			exit;
		
		
	}

}