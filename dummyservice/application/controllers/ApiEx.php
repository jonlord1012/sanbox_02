<?php
defined('BASEPATH') or exit('No direct script access allowed');
ini_set('max_file_uploads', '100');

class ApiEx extends MY_Controller
{

   public function index()
   {
      echo "API Extended Endpoint";
   }

   public function upload()
   {

      header('Access-Control-Allow-Origin: *');
      header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
      header('Access-Control-Allow-Headers: Content-Type');

      // Handle preflight OPTIONS request
      if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
         exit(0);
      }
      // 1. Bypass or Custom Auth - "Backdoor" mode
      // Option A: Use a secret key parameter for access (e.g., ?key=SECRET_BACKDOOR_KEY)
      $secretKey = $this->input->get('key');

      $definedKey = "Uv1lNyangkutP3l1tAks3s"; // Define a strong secret key in your config or here

      if ($secretKey !== $definedKey) {
         $this->load->model('Mconfigkey');
         $tokenCheck = $this->Mconfigkey->checktoken();
         $vtoken = json_decode($tokenCheck, true);
         if ($vtoken['success'] == 'false') {
            $this->output
               ->set_content_type('application/json')
               ->set_output(json_encode([
                  'success' => false,
                  'message' => 'Access Denied. Invalid token or secret key.'
               ]));
            return;
         }
      }

      // 2. Handle Multi-File Upload
      if (!empty($_FILES)) {
         $baseUploadPath = 'F:/uploads/from_portal/manual/bc_up/';
         $backupPath = 'F:/uploads/from_portal/backup/bc_up/' . date('Y-m-d') . '/';

         $customFolder = $this->input->post_get('folder');
         if (!empty($customFolder)) {
            $customFolder = preg_replace('/[^a-zA-Z0-9_-]/', '', $customFolder);
            $baseUploadPath .= $customFolder . '/';
            $backupPath .= $customFolder . '/';
         }

         // Ensure both main and backup directories exist
         if (!is_dir($baseUploadPath)) {
            mkdir($baseUploadPath, 0777, TRUE);
         }
         if (!is_dir($backupPath)) {
            mkdir($backupPath, 0777, TRUE);
         }

         $results = [];
         $hasError = false;

         // Load upload library with basic config
         $this->load->library('upload');

         // Loop through each file
         foreach ($_FILES as $fieldName => $fileData) {
            if (is_array($fileData['name'])) {
               $fileCount = count($fileData['name']);
               for ($i = 0; $i < $fileCount; $i++) {
                  if ($fileData['error'][$i] == UPLOAD_ERR_NO_FILE) continue;

                  $originalFileName = $fileData['name'][$i];
                  $tempFilePath = $fileData['tmp_name'][$i];
                  $finalFilePath = $baseUploadPath . $originalFileName;
                  $backupFilePath = $backupPath . $originalFileName;

                  // 3. BACKUP FIRST: If file exists in destination, move it to backup
                  if (file_exists($finalFilePath)) {
                     if (!is_dir(dirname($backupFilePath))) {
                        mkdir(dirname($backupFilePath), 0777, TRUE);
                     }
                     if (file_exists($backupFilePath)) {
                        $backupFileInfo = pathinfo($backupFilePath);
                        $timestamp = date('Ymd-His');
                        $backupFilePath = $backupPath . $backupFileInfo['filename'] . '_' . $timestamp . '.' . $backupFileInfo['extension'];
                     }
                     rename($finalFilePath, $backupFilePath);
                     $results['backup'][] = "Backed up previous version: " . basename($backupFilePath);
                  }

                  // 4. MANUALLY move the uploaded file (bypass CI Upload library for naming)
                  if (move_uploaded_file($tempFilePath, $finalFilePath)) {
                     $results['success'][$fieldName][] = [
                        'original_name' => $originalFileName,
                        'saved_name' => $originalFileName, // Same as original!
                        'full_path' => $finalFilePath
                     ];
                  } else {
                     $hasError = true;
                     $results['errors'][$fieldName][] = "Failed to move uploaded file: " . $originalFileName;
                  }
               }
            } else {
               // Standard single file input
               if ($fileData['error'] == UPLOAD_ERR_NO_FILE) continue;

               $originalFileName = $fileData['name'];
               $tempFilePath = $fileData['tmp_name'];
               $finalFilePath = $baseUploadPath . $originalFileName;
               $backupFilePath = $backupPath . $originalFileName;

               // Backup logic for single file
               if (file_exists($finalFilePath)) {
                  if (!is_dir(dirname($backupFilePath))) {
                     mkdir(dirname($backupFilePath), 0777, TRUE);
                  }
                  if (file_exists($backupFilePath)) {
                     $backupFileInfo = pathinfo($backupFilePath);
                     $timestamp = date('Ymd-His');
                     $backupFilePath = $backupPath . $backupFileInfo['filename'] . '_' . $timestamp . '.' . $backupFileInfo['extension'];
                  }
                  rename($finalFilePath, $backupFilePath);
                  $results['backup'][] = "Backed up previous version: " . basename($backupFilePath);
               }

               // Manually move the single file
               if (move_uploaded_file($tempFilePath, $finalFilePath)) {
                  $results['success'][$fieldName] = [
                     'original_name' => $originalFileName,
                     'saved_name' => $originalFileName,
                     'full_path' => $finalFilePath
                  ];
               } else {
                  $hasError = true;
                  $results['errors'][$fieldName] = "Failed to move uploaded file: " . $originalFileName;
               }
            }
         }

         // 5. Final Response
         $response = [
            'success' => !$hasError,
            'message' => $hasError ? 'Some files failed to upload.' : 'All files uploaded successfully.',
            'results' => $results
         ];

         $this->output
            ->set_content_type('application/json')
            ->set_output(json_encode($response));
         return;
      } else {
         // ... [The rest of your command logic (list, delete) remains the same] ...
         $command = $this->input->post_get('command');
         // ... [Keep the existing switch-case structure for commands] ...
      }
   }

   function testUpload($param)
   {
      if (isset($param)) {
         $fileName = substr($param['FileName'], strrpos($param['FileName'], "_") + 1);
         $noAju = str_replace(".xlsx", "", $fileName);

         $data['FilePath'] = $param['FilePath'];
         $data['FileName'] = $fileName;
         $data['PNOMOR_AJU'] = $noAju;
         #$data['VUSERNAME'] = 'SP_SYNC';
         $this->load->model('Mportal_data');
         $x = $this->Mportal_data->process_upload_form($data);
         #print_r($x);
         if ($x) {
            return ($x);
         }
      } else {
         $retMe = array("success" => "false", "message" => "dokumen tidak dapat di upload / format dokumen tidak sesuai ");
         return (json_encode($retMe));
      }
   }
}