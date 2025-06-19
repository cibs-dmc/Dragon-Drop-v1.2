const cardZone = $("#card-wrapper");
const form = $("#myForm");

let validated = false;

const variableLabels = [
  "Record ID",
  "Session Date",
  "Session Week",
  "Session Day",
  "Participated in proper session?",
  "Why not?",
  "Other, explain",
  "What type of technical difficulties?",
  "Pre-HR",
  "Pre-RPE",
  // "Pre-Safety concerns?",
  "Mid-HR",
  "Mid-RPE",
  // "Mid-Safety concerns?",
  "Post-HR",
  "Post-RPE",
  // "Post-Safety concerns?",
  "Playing brain game?",
  "Why not?",
  "Brain game technical difficulties?",
  "RPE Cognitive Exertion",
  "Notes",
];

const mcVariables = [
  {
    0: "grp_safety_pre___0",
    1: "grp_safety_pre___1",
    2: "grp_safety_pre___2",
    3: "grp_safety_pre___3",
    4: "grp_safety_pre___4",
    5: "grp_safety_pre___5",
    6: "grp_safety_pre___6",
    7: "grp_safety_pre___7",
    8: "grp_safety_pre___8",
    9: "grp_safety_pre___9",
    99: "grp_safety_pre___99",
  },
  {
    0: "grp_safety_mid___0",
    1: "grp_safety_mid___1",
    2: "grp_safety_mid___2",
    3: "grp_safety_mid___3",
    4: "grp_safety_mid___4",
    5: "grp_safety_mid___5",
    6: "grp_safety_mid___6",
    7: "grp_safety_mid___7",
    8: "grp_safety_mid___8",
    9: "grp_safety_mid___9",
    99: "grp_safety_mid___99",
  },
  {
    0: "grp_safety_post___0",
    1: "grp_safety_post___1",
    2: "grp_safety_post___2",
    3: "grp_safety_post___3",
    4: "grp_safety_post___4",
    5: "grp_safety_post___5",
    6: "grp_safety_post___6",
    7: "grp_safety_post___7",
    8: "grp_safety_post___8",
    9: "grp_safety_post___9",
    99: "grp_safety_post___99",
  },
];

const pre = {
  "pre-1": "presurgery_week_1_arm_1",
  "pre-2": "presurgery_week_2_arm_1",
  "pre-3": "presurgery_week_3_arm_1",
  "pre-4": "presurgery_week_4_arm_1",
  "pre-5": "presurgery_week_5_arm_1",
  "pre-6": "presurgery_week_6_arm_1",
  "pre-7": "presurgery_week_7_arm_1",
  "pre-8": "presurgery_week_8_arm_1",
  "pre-9": "presurgery_week_9_arm_1",
  "pre-10": "presurgery_week_10_arm_1",
  "pre-11": "presurgery_week_11_arm_1",
  "pre-12": "presurgery_week_12_arm_1",
  "pre-13": "presurgery_week_13_arm_1",
  "pre-14": "presurgery_week_14_arm_1",
  "pre-15": "presurgery_week_15_arm_1",
  "pre-16": "presurgery_week_16_arm_1",
  "pre-17": "presurgery_week_17_arm_1",
  "pre-18": "presurgery_week_18_arm_1",
  "pre-19": "presurgery_week_19_arm_1",
  "pre-20": "presurgery_week_20_arm_1",
  "pre-21": "presurgery_week_21_arm_1",
  "pre-22": "presurgery_week_22_arm_1",
  "pre-23": "presurgery_week_23_arm_1",
  "pre-24": "presurgery_week_24_arm_1",
  "pre-25": "presurgery_week_25_arm_1"
};

const post = {
  "post-1": "postsurgery_week_1_arm_1",
  "post-2": "postsurgery_week_2_arm_1",
  "post-3": "postsurgery_week_3_arm_1",
  "post-4": "postsurgery_week_4_arm_1",
  "post-5": "postsurgery_week_5_arm_1",
  "post-6": "postsurgery_week_6_arm_1",
  "post-7": "postsurgery_week_7_arm_1",
  "post-8": "postsurgery_week_8_arm_1",
  "post-9": "postsurgery_week_9_arm_1",
  "post-10": "postsurgery_week_1_arm_1b",
  "post-11": "postsurgery_week_1_arm_1c",
  "post-12": "postsurgery_week_1_arm_1d",
  "post-13": "postsurgery_week_1_arm_1e",
  "post-14": "postsurgery_week_1_arm_1f",
  "post-15": "postsurgery_week_1_arm_1g",
  "post-16": "postsurgery_week_1_arm_1h"
};

//drag and drop functionality
document.querySelectorAll(".drop-zone__input").forEach((inputElement) => {
  const dropZoneElement = inputElement.closest(".drop-zone");

  dropZoneElement.addEventListener("click", (e) => {
    inputElement.click();
  });

  inputElement.addEventListener("change", (e) => {
    if (inputElement.files.length) {
      updateThumbnail(dropZoneElement, inputElement.files[0]);
    }
  });

  dropZoneElement.addEventListener("dragover", (e) => {
    e.preventDefault();

    dropZoneElement.classList.add("drop-zone--over");
  });

  ["dragleave", "dragend"].forEach((type) => {
    dropZoneElement.addEventListener(type, (e) => {
      dropZoneElement.classList.remove("drop-zone--over");
    });
  });

  dropZoneElement.addEventListener("drop", (e) => {
    e.preventDefault();
    // console.log(e.dataTransfer.files);

    if (e.dataTransfer.files.length) {
      inputElement.files = e.dataTransfer.files;
      updateThumbnail(dropZoneElement, e.dataTransfer.files[0]);
    }

    dropZoneElement.classList.remove("drop-zone--over");
  });
});

form.on("submit", (e) => {
  e.preventDefault();
  let formData = new FormData(document.getElementById("myForm"));
  for(let [key, value] of formData.entries()) {
    console.log(`${key}: ${value}`);
  };
  $.ajax({
    type: "POST",
    url: "handler.php",
    // dataType: "json",
    data: formData,
    contentType: false,
    cache: false,
    processData: false,
    success: function (data) {
      console.log(data);
      if (JSON.parse(data).length > 1) {
        showDataCards(data);
      } else {
        alert("No new data");
      }
    },
    error: function (request, error) {
      console.log(JSON.stringify(error));
    },
  });
});

function updateThumbnail(dropZoneElement, file) {
  // console.log(dropZoneElement);
  // console.log(file);
  let thumbnailElement = dropZoneElement.querySelector(".drop-zone__thumb");

  if (dropZoneElement.querySelector(".drop-zone__prompt")) {
    dropZoneElement.querySelector(".drop-zone__prompt").remove();
  }

  if (!thumbnailElement) {
    thumbnailElement = document.createElement("div");
    thumbnailElement.classList.add("drop-zone__thumb");
    dropZoneElement.appendChild(thumbnailElement);
  }

  thumbnailElement.dataset.label = file.name;

  if (file.type.startsWith("image/")) {
    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = () => {
      thumbnailElement.style.backgroundImage = `url('${reader.result}')`;
    };
  } else {
    thumbnailElement.style.backgroundImage = "url('./assets/dragndrop.png')";
  }
}

//display data from dropped file
function showDataCards(array) {
  // console.log(JSON.parse(array));
  cardZone.empty();
  cardZone.next().remove();
  cardZone.next().remove();
  // console.log(cardZone.children());
  let parsedArray = JSON.parse(array);

  for (var i = 0; i < parsedArray.length; i++) {
    // console.log(parsedArray[i]);
    let object = parsedArray[i];
    let card = $("<form>");
    let deleteBtn = $("<button>");
    // let btn = $("<button>");
    // let eventDropdown = createDropdown(parsedArray[0]);

    card
      .attr("class", "card")
      .attr("id", parsedArray[i]["record_id"])
      .prop("method", "POST")
      .prop("enctype", "multipart/form-data")
      .prop("name", parsedArray[i]["record_id"]);
    // btn.attr("class", "confirm-data-btn").text("Confirm Data");
    // btn.click(confirmCard);
    deleteBtn
      .html("&#x2716")
      .css({ color: "red", "background-color": "#76bb4a", border: "none" })
      .addClass("delete-btn");
    deleteBtn.click(deleteCard);
    card.append(deleteBtn);

    for (const key in object) {
      //   console.log(object);
      // if(key === 'grp_session_date') {
      //     // card.append(eventDropdown);
      //     // let instanceDrop = createInstaOp();
      //     card.append(instanceDrop);

      // }
      if (key === "grp_hr_mid") {
        let preDrop = createMcDropdown();
        let row = $("<div>");
        let span = $("<span>");

        preDrop.css("width", "50%").attr("class", "grp-safety-pre");
        span.css("width", "50%");
        span.text("Pre-Safety concerns?");

        row.attr("class", "card-row");
        row.append(span).append(preDrop);

        card.append(row);
      }
      if (key === "grp_hr_post") {
        let midDrop = createMcDropdown();
        let row = $("<div>");
        let span = $("<span>");

        midDrop.css("width", "50%").attr("class", "grp-safety-mid");
        span.css("width", "50%");
        span.text("Mid-Safety concerns?");

        row.attr("class", "card-row");
        row.append(span).append(midDrop);
        card.append(row);
      }
      if (key === "session_game_yn") {
        let postDrop = createMcDropdown();
        let row = $("<div>");
        let span = $("<span>");

        postDrop.css("width", "50%").attr("class", "grp-safety-post");
        span.css("width", "50%");
        span.text("Post-Safety concerns?");

        row.attr("class", "card-row");
        row.append(span).append(postDrop);
        card.append(row);
      }
      let row = $("<div>");
      let label = $("<label>");
      let input = $("<input>");

      row.attr("class", "card-row");
      label.attr("for", key).css("width", "50%").text(key);
      input
        .attr("type", "text")
        .css("width", "50%")
        .attr("id", key)
        .attr("name", key)
        .attr("class", "card-input")
        .val(object[key]);

      row.append(label);
      row.append(input);

      card.append(row);
    }
    changeLabelText(card);

    // console.log(object);

    // card.append(btn);
    cardZone.append(card);

    // parentElement.insertBefore(newElement, parentElement.children[2]);
  }
  let submit = $("<button>");
  let confirmAll = $("<button>");
  submit.attr("class", "btn");
  confirmAll.attr("class", "btn").attr("id", "confirm");
  submit.on("click", postToRedcap);
  confirmAll.click(confirmAllCards);
  submit.text("Send Data to REDCap");
  confirmAll.text("Confirm All Cards");
  cardZone.after(submit);
  cardZone.after(confirmAll);
}

//confirm individual card
function confirmCard(e) {
  e.preventDefault();
  let clickedBtn = $(this);
  let parentCard = clickedBtn.parent();
  let inputs = parentCard.find("input");
  let dropdown = parentCard.find("select");
  if (parentCard.css("background-color") === "rgb(118, 187, 74)") {
    parentCard.css("background-color", "#cd5126");
    inputs.prop("readonly", true);
    inputs.css("color", "grey");
    clickedBtn.text("Make Edits").css("border-color", "#76bb4a");
  } else {
    parentCard.css("background-color", "#76bb4a");
    inputs.prop("readonly", false);
    inputs.css("color", "black");
    clickedBtn.text("Confirm Data").css("border-color", "#cd5126");
  }
  confirmThisDropdown(dropdown);
}

//create multiple choice options for dropdown
function createMcDropdown() {
  let mcDropdownOptions = {
    0: "None",
    1: "Chest pain < 15 min",
    2: "Chest pain ≥ 15 min",
    3: "Fainting",
    4: "Elevated HR > Max HR",
    5: "RPE too high",
    6: "Dizziness",
    7: "Fall off chair",
    8: "Severe Shortness of Breath (SOB)",
    9: "Severe muscle pain",
    99: "Other",
  };

  let mcDropdownContainer = $("<select>");

  mcDropdownContainer.prop("multiple", true);

  for (const key in mcDropdownOptions) {
    let option = $("<option>");
    // console.log(key);

    option.attr("id", key).attr("value", key).text(mcDropdownOptions[key]);

    option.mousedown(function (e) {
      e.preventDefault();
      $(this).prop("selected", !$(this).prop("selected"));
      return false;
    });

    if (key === "0") {
      option.attr("selected", true);
    }

    mcDropdownContainer.append(option);
  }

  return mcDropdownContainer;
}

//change variable label
function changeLabelText(card) {
  let labels = card.find("label");
  // console.log(labels);
  for (var i = 0; i < variableLabels.length; i++) {
    // console.log(variableLabels[i]);
    // console.log(labels[i].innerText);
    labels[i].innerText = variableLabels[i];
  }
}

//post data to redcap
function postToRedcap() {
  let cards = cardZone.children();
  let allData = [];

  //check for card validation
  for (var i = 0; i < cards.length; i++) {
    var thisCard = $(cards[i]);
    if (thisCard.css("background-color") === "rgb(118, 187, 74)") {
      alert("please validate all cards");
      return;
    }
  }

  cards.each(function () {
    $(this).find("option").prop("disabled", false);
    let thisCardObj = {};
    let cardData = $(this).serializeArray();
    let participated = cardData[4].value.toLowerCase().replace(" ", "");

    let brainGames = cardData[14].value.toLowerCase().trim();
    // console.log(participated);
    cardData[2].value = convertEvent(cardData[2]);
    // console.log(cardData[2]);
    

    if (participated === "yc") {
      cardData[4].value = 1;
    } else if (participated === "yp") {
      cardData[4].value = 2;
    } else if (participated === "n") {
      cardData[4].value = 0;
    }
    if (brainGames === "y") {
      cardData[14].value = 1;
    } else if (brainGames === "n") {
      cardData[14].value = 0;
    } else if (brainGames === "u") {
      cardData[14].value = 2;
    }

    // let dropdownVal = $(this).find(".dropdown").val();
    // let instaVal = $(this).find(".redcap_repeat_instance").val();

    let preDropVals = $(this).find(".grp-safety-pre").val();
    let midDropVals = $(this).find(".grp-safety-mid").val();
    let postDropVals = $(this).find(".grp-safety-post").val();
    let preSafety = {};
    let midSafety = {};
    let postSafety = {};

    for (var i = 0; i < mcVariables.length; i++) {
      for (const key in mcVariables[i]) {
        // console.log(mcVariables[i][key]);
        let tp = mcVariables[i][key].slice(11, 14);
        // console.log(tp);
        //organize pre-safety data
        if (tp === "pre") {
          // console.log(mcVariables[i][key])
          for (let j = 0; j < preDropVals.length; j++) {
            // console.log(preDropVals, preDropVals.length);
            if (key === preDropVals[j]) {
              // console.log("The following has been checked: ", mcVariables[i][key]);
              preSafety[mcVariables[i][key]] = 1;
              break;
            } else {
              preSafety[mcVariables[i][key]] = 0;
            }
          }
        } else if (tp === "mid") {
          for (let j = 0; j < midDropVals.length; j++) {
            // console.log(preDropVals, preDropVals.length);
            if (key === midDropVals[j]) {
              // console.log("The following has been checked: ", mcVariables[i][key]);
              midSafety[mcVariables[i][key]] = 1;
              break;
            } else {
              midSafety[mcVariables[i][key]] = 0;
            }
          }
        } else if (tp === "pos") {
          for (let j = 0; j < postDropVals.length; j++) {
            // console.log(preDropVals, preDropVals.length);
            if (key === postDropVals[j]) {
              // console.log("The following has been checked: ", mcVariables[i][key]);
              postSafety[mcVariables[i][key]] = 1;
              break;
            } else {
              postSafety[mcVariables[i][key]] = 0;
            }
          }
        }
      }
    }

    for (var i = 0; i < cardData.length; i++) {
      if (i === 1) {
        // thisCardObj["redcap_event_name"] = event;
        // console.log(thisCardObj);

        thisCardObj["redcap_repeat_instrument"] = "group_session_details";
        // thisCardObj["redcap_repeat_instance"] = instaVal;
        cardData[i]["value"] = formatDate(cardData[i]["value"]);
        formatDate(cardData[i]["value"]);
      }
      // console.log(cardData[i]['name']);
      thisCardObj[cardData[i]["name"]] = cardData[i]["value"];
    }
    // console.log(thisCardObj);
    thisCardObj["group_session_details_complete"] = 2;
    $.extend(thisCardObj, preSafety, midSafety, postSafety);
    allData.push(thisCardObj);
    // console.log(thisCardObj);
  });

  // console.log("ALL DATA: ", allData);

  $.ajax({
    type: 'POST',
    url: 'handler.php',
    // dataType: 'json',
    data: JSON.stringify(allData),
    contentType: 'application/json',
    cache: false,
    processData: false,
    success: function (data) {
      // console.log(data.slice(2, 7));
      if(data.slice(2, 7) === "error") {
        alert(data);
      } else if(data.slice(2, 7) === "count") {
        alert("Success");
        location.reload();
      }
    },
    error: function (request, error) {
      console.log(JSON.stringify(error));
    },
  });
}

function confirmAllCards(e) {
  e.preventDefault();
  let cards = cardZone.children();
  let inputs = cards.find("input");
  // let dropdown = cards.find("select");
  let confirmCardBtn = cards.find(".confirm-data-btn");
  let deleteBtn = cards.find(".delete-btn");
  let safety = cards.find("option");
  let confirmAllBtn = $("#confirm");
  if (confirmAllBtn.text() === "Confirm All Cards") {
    confirmAllDropdown();
    cards.each(function () {
      cards.css("background-color", "#cd5126");
      deleteBtn.css("background-color", "#cd5126");
      inputs.prop("readonly", true);
      safety.prop("disabled", true);
      inputs.css("color", "grey");
    });
    confirmAllBtn.text("Edit Cards");
    confirmCardBtn.text("Make Edits").css("border-color", "#76bb4a");
  } else {
    confirmAllDropdown();
    cards.each(function () {
      cards.css("background-color", "#76bb4a");
      deleteBtn.css("background-color", "#76bb4a");
      inputs.prop("readonly", false);
      safety.prop("disabled", false);
      inputs.css("color", "black");
    });
    confirmAllBtn.text("Confirm All Cards");
    confirmCardBtn.text("Confirm Data").css("border-color", "#cd5126");
  }
}

function createDropdown(array) {
  // console.log(array);
  let row = $("<div>");
  let text = $("<span>");
  let dropdown = $("<select>");

  row.attr("class", "card-row");
  text.css("width", "50%");
  text.text("Time point");
  dropdown.attr("class", "dropdown");
  dropdown.prop("name", "events");
  dropdown.css("text-align-last", "center");
  let firstOption = $("<option>");
  firstOption
    .text("--Select an Event--")
    .attr("disabled", true)
    .attr("selected", true);

  dropdown.append(firstOption);
  for (let i = 0; i < array.length; i++) {
    // console.log(array[i]);
    let option = $("<option>");
    option
      .attr("id", array[i]["unique_event_name"])
      .attr("value", array[i]["unique_event_name"])
      .text(array[i]["event_name"]);
    dropdown.append(option);
  }
  row.append(text, dropdown);
  return row;
}

function confirmAllDropdown() {
  let cards = cardZone.children();
  let dropdown = cards.find("select");
  dropdown.css("background-color") === "rgb(255, 255, 255)"
    ? dropdown.css("background-color", "goldenrod")
    : dropdown.css("background-color", "white");
  dropdown.prop("disabled") === false
    ? dropdown.prop("disabled", true)
    : dropdown.prop("disabled", false);
}

function confirmThisDropdown(dropdown) {
  dropdown.css("background-color") === "rgb(255, 255, 255)"
    ? dropdown.css("background-color", "goldenrod")
    : dropdown.css("background-color", "white");
  dropdown.prop("disabled") === false
    ? dropdown.prop("disabled", true)
    : dropdown.prop("disabled", false);
}

function formatDate(date) {
  let firstParenth = date.indexOf("/");
  let secondParenth = date.lastIndexOf("/");
  let month = date.substr(0, date.indexOf("/"));
  let day = date.slice(firstParenth + 1, secondParenth);
  let year = date.slice(-4);
  let newDate = year + "-" + month + "-" + day;
  // console.log(newDate);
  return newDate;
}

function createInstaOp() {
  let row = $("<div>");
  let span = $("<span>");
  let instaBox = $("<select>");
  let optionText = $("<option>");
  let option1 = $("<option>");
  let option2 = $("<option>");
  let option3 = $("<option>");

  row.attr("class", "card-row");

  span.text("Session instance this week").css("width", "48%");

  instaBox
    .attr("name", "redcap_repeat_instance")
    .attr("class", "redcap_repeat_instance")
    .css("width", "52%")
    .css("font-size", "11px")
    .css("text-align-last", "center");

  optionText
    .attr("disabled", true)
    .attr("selected", true)
    .text("--Choose Instance--");

  option1.attr("value", 1).text("1");
  option2.attr("value", 2).text("2");
  option3.attr("value", 3).text("3");

  instaBox.append(optionText, option1, option2, option3);
  row.append(span, instaBox);

  return row;
}

function deleteCard(e) {
  e.preventDefault();
  console.log($(this).parent());
  $(this).parent().remove();
}

function convertEvent(obj) {
  let prefix = obj['value'].toLowerCase();
  let returnVal = '';
  // console.log(prefix.slice(0,3));
  if(prefix.slice(0,3) === 'pre') {
    // console.log("pre");
    returnVal = pre[prefix];
    return returnVal;
  } else if(prefix.slice(0,3) === 'pos') {
    // console.log("pos");
    returnVal = post[prefix];
    return returnVal;
  }
}
