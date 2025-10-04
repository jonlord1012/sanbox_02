<?php
defined('BASEPATH') or exit('No direct script access allowed');

require_once APPPATH . 'libraries/HTTP/Request2.php'; // Adjust the path as necessary

class AWDataApi extends MY_Controller {

    public function provide($invoiceNumber) {
        // Assuming you have a method to get data from your database
        $this->load->database();
        
        $query = $this->db->get_where('your_table_name', array('invoice_number' => $invoiceNumber)); // Adjust query as needed
        $data = $query->result_array();

        echo json_encode($data);
    }

    public function getplb($invoiceNumber) {
        $destinationUrl = 'https://pslibalaraja.com:8084/plb/dummyservices/plbdataapi/provide/' . $invoiceNumber;

        $request = new HTTP_Request2();
        $request->setUrl($destinationUrl);
        $request->setMethod(HTTP_Request2::METHOD_GET);

        try {
            $response = $request->send();
            if ($response->getStatus() == 200) {
                $data = json_decode($response->getBody(), true);
                // Assuming the data is in JSON format and decoded into an associative array
                if ($data) {
                    // Write data to the database
                    $this->load->database();
                    foreach ($data as $row) {
                        $this->db->insert('your_table_name', $row); // Replace 'your_table_name' with your actual table name
                    }
                    echo "Data successfully written to the database.";
                } else {
                    echo "No data to write.";
                }
            } else {
                echo "Failed to retrieve data. HTTP Status: " . $response->getStatus();
            }
        } catch (HTTP_Request2_Exception $e) {
            echo 'Error: ' . $e->getMessage();
        }
    }
}
?>