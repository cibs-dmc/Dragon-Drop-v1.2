<?php

include 'api.php';

// $events = json_decode(getEvents(), true);
$group_sesh_data = json_decode(getInstrumentData(), true);
// var_dump($group_sesh_data);

$file = $_FILES;

// $rc_data = $_POST;
$_POST = json_decode(file_get_contents('php://input'), true);


if(isset($file['myFile'])) {

    
    // $instrument_data = json_decode(getInstrumentData(), true);

    // echo $instrument_data;


    $myFile = $file['myFile'];
    $file_name = $file['myFile']['name'];
    $full_path = $file['myFile']['full_path'];
    $tmp_name = $file['myFile']['tmp_name'];
    
    $file_data = file_get_contents($tmp_name, true);
    $lines = explode("\n", $file_data);

    //Initiating data import variable
    $import_data = [];

    //push events to import_data arrray
    array_push($import_data);

    //variable names for imported data
    // $import_headers = ["record_id", "grp_session_date", "grp_part_yn", "grp_part_rsn", "session_group_td", "grp_hr_pre", "grp_rpe_pre", "grp_safety_pre", "grp_hr_mid", "grp_rpe_mid", "grp_safety_mid", "grp_hr_post", "grp_rpe_post", "grp_safety_post", "session_game_yn", "session_game_why_not", "session_game_td", "session_game_rpe", "session_notes"];
    $import_headers = ["record_id", "grp_session_date", "redcap_event_name" ,"redcap_repeat_instance", "grp_part_yn", "grp_part_rsn", "grp_part_other","session_group_td", "grp_hr_pre", "grp_rpe_pre", "grp_hr_mid", "grp_rpe_mid", "grp_hr_post", "grp_rpe_post", "session_game_yn", "session_game_why_not", "session_game_td", "session_game_rpe", "session_notes"];

    $import_values = [];

    //formatting, organizing data for import
    for($i = 1; $i < count($lines); $i++) {
        $current_record_import_values = [];
        $current_record = $lines[$i];
        $current_record_dp = explode(",", $current_record);

        if(!empty($current_record_dp[0])) {
     
        array_push($current_record_import_values, $current_record_dp[4], $current_record_dp[0], $current_record_dp[1], $current_record_dp[2], $current_record_dp[6], $current_record_dp[7], $current_record_dp[8], $current_record_dp[9], $current_record_dp[10], $current_record_dp[11], $current_record_dp[13], $current_record_dp[14], $current_record_dp[16], $current_record_dp[17], $current_record_dp[19], $current_record_dp[20], $current_record_dp[21], $current_record_dp[22], $current_record_dp[25]);

        array_push($import_values, $current_record_import_values);
        }

    };
    // array_push($comparable_arr, $import_values, $group_sesh_data);
    // var_dump($comparable_arr);
    // $new_records = array_values(array_filter($comparable_arr, "filterNewRecords", ARRAY_FILTER_USE_BOTH));
    // $new_records = array_map("filterNewRecords", $import_values, $group_sesh_data);

    // var_dump($new_records);
    $new_records = filterNewRecords($import_values, $group_sesh_data);


        for($i = 0; $i < count($new_records); $i++) {
            $current_record = $new_records[$i];
            // var_dump($current_record).PHP_EOL;
            // var_dump($group_sesh_data).PHP_EOL;

            // var_dump($new_records);
            // $break;

            
            $record_with_headers_arr = [];
            // echo json_encode($current_record);
            if($current_record != null) {
            for($j = 0; $j < count($import_headers); $j++) {
                // echo $import_headers[$j].' = '.$current_record[$j].PHP_EOL;
                $record_with_headers_arr[$import_headers[$j]] = $current_record[$j];

            }
            }
            array_push($import_data, $record_with_headers_arr);

            // echo json_encode($events);
            }
     echo json_encode($import_data);

};

if(isset($_POST)) {
    // echo json_encode($_POST);
    $data_array = $_POST;
    // for($i = 0; $i < count($data_array); $i++) {
    //     print_r($data_array[$i]);
    // }
    // echo is_array($data_array);
    $json_data = json_encode($data_array);
    
    // print_r($json_data);

    echo postSessionData($json_data);
}

function formatDate($date) {
        $firstParenth = strpos($date, '/');
        $secondParenth = strrpos($date, '/');
        $month = substr($date, 0, $firstParenth);
        $day = substr($date, $firstParenth+1, ($secondParenth-$firstParenth)-1);
        $year = substr($date, $secondParenth+1);
        if(strlen($month) === 1) {
            $month = '0'.$month;
        }
        if(strlen($day) === 1) {
            $day = '0'.$day;
        }
        $newDate = $year."-".$month."-".$day;
        // echo $newDate.PHP_EOL;
        return $newDate;
}

function filterNewRecords($arr1, $arr2) {
    // var_dump($arr2);
    for($i = 0; $i < count($arr1); $i++) {
        $current_csv_record = $arr1[$i];
        $date = formatDate($arr1[$i][1]);
        foreach($arr2 as $red_record) {
            if($current_csv_record[0] === $red_record['record_id'] && $date === $red_record['grp_session_date']) {
                array_splice($arr1, $i, 1);
                $i--;
                break;
            }
        }
    }
    // var_dump($arr1);
    return $arr1;
}

?>