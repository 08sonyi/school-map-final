function guide() {

  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;

  const startInfo = placeInfo[start];
  const endInfo = placeInfo[end];

  const FOOTER =
    "<br><br>자세한 위치는 해당 건물 지도를 확인해주세요.";

  if (!startInfo || !endInfo) {
    document.getElementById("result").innerHTML =
      "출발/도착을 선택해주세요." + FOOTER;
    return;
  }

  if (start === end) {
    document.getElementById("result").innerHTML =
      "현재 같은 위치입니다." + FOOTER;
    return;
  }

  let result = "";

  // ===========================
  // 같은 건물
  // ===========================
  if (startInfo.building === endInfo.building) {

    result =
      "📍 " +
      endInfo.building +
      " " +
      endInfo.floor +
      "층으로 이동하세요.<br><br>";

    if (startInfo.floor < endInfo.floor) {
      result += "⬆ 계단을 이용하여 올라가세요.";
    }

    else if (startInfo.floor > endInfo.floor) {
      result += "⬇ 계단을 이용하여 내려가세요.";
    }

    else {
      result += "같은 층입니다. 복도를 따라 이동하세요.";
    }

    result += FOOTER;
  }

  // ===========================
  // 다른 건물
  // ===========================
  else {

    let vertical = "";

    if (startInfo.floor < endInfo.floor) {
      vertical = "⬆ " + endInfo.floor + "층으로 이동하세요.";
    }

    else if (startInfo.floor > endInfo.floor) {
      vertical = "⬇ " + endInfo.floor + "층으로 이동하세요.";
    }

    else {
      vertical = endInfo.floor + "층으로 이동하세요.";
    }

    // =====================================
    // 글로벌 ↔ 융합
    // =====================================
    if (
      (startInfo.building === "글로벌관" &&
        endInfo.building === "융합인재관") ||

      (startInfo.building === "융합인재관" &&
        endInfo.building === "글로벌관")
    ) {

      result =
        "📍 이동 경로 안내<br><br>" +
        "① 연결통로를 이용하여 " +
        endInfo.building +
        "으로 이동하세요.<br>" +
        "② " +
        vertical +
        FOOTER;
    }

    // =====================================
    // 글로벌 → 본관
    // =====================================
    else if (
      startInfo.building === "글로벌관" &&
      endInfo.building === "본관"
    ) {

      let direction = "";

      // ---------- 본관 1층 ----------

      if (endInfo.floor === 1) {

        if ([
          "교무실1",
          "교감실",
          "행정실",
          "보건실",
          "컴퓨터실1"
        ].includes(end)) {

          direction =
            "③ 계단을 내려간 후 왼쪽으로 이동하세요.";
        }

        else if ([
          "2학년 1반~3반",
          "교무실2"
        ].includes(end)) {

          direction =
            "③ 계단을 내려간 후 오른쪽으로 이동하세요.";
        }

        else if ([
          "2학년 4반~6반"
        ].includes(end)) {

          direction =
            "③ 계단을 내려간 후 오른쪽으로 이동한 뒤 코너를 돌아 이동하세요.";
        }

      }

      // ---------- 본관 2층 ----------

      else {

        if ([
          "3학년 1반~4반"
        ].includes(end)) {

          direction =
            "③ 연결통로 기준 직진하세요.";
        }

        else if ([
          "도서관열람실",
          "소회의실",
          "대회의실",
          "방송실",
          "교무실3",
          "야자실"
        ].includes(end)) {

          direction =
            "③ 연결통로 기준 오른쪽으로 이동한 뒤 코너를 돌아 이동하세요.";
        }

        else if ([
          "3학년부",
          "3학년 5반~6반",
          "다목적실2"
        ].includes(end)) {

          direction =
            "③ 연결통로 기준 직진 후 코너를 돌아 이동하세요.";
        }

      }

      result =
        "📍 본관 " +
        endInfo.floor +
        "층 이동 안내<br><br>" +

        "① 연결통로를 이용하여 본관으로 이동하세요.<br>";

      if (endInfo.floor === 1) {
        result +=
          "② 계단을 이용하여 1층으로 내려가세요.<br>";
      }

      result +=
        direction +
        FOOTER;
    }

    // =====================================
    // 융합 → 본관
    // =====================================
    else if (
      startInfo.building === "융합인재관" &&
      endInfo.building === "본관"
    ) {

      let direction = "";

      if (endInfo.floor === 1) {

        if ([
          "교무실1",
          "교감실",
          "행정실",
          "보건실",
          "컴퓨터실1"
        ].includes(end)) {

          direction =
            "③ 계단을 내려간 후 왼쪽으로 이동하세요.";
        }

        else if ([
          "2학년 1반~3반",
          "교무실2"
        ].includes(end)) {

          direction =
            "③ 계단을 내려간 후 오른쪽으로 이동하세요.";
        }

        else if ([
          "2학년 4반~6반"
        ].includes(end)) {

          direction =
            "③ 계단을 내려간 후 오른쪽으로 이동한 뒤 코너를 돌아 이동하세요.";
        }

      }

      else {

        if ([
          "3학년 1반~4반"
        ].includes(end)) {

          direction =
            "③ 연결통로 기준 직진하세요.";
        }

        else if ([
          "도서관열람실",
          "소회의실",
          "대회의실",
          "방송실",
          "교무실3",
          "야자실"
        ].includes(end)) {

          direction =
            "③ 연결통로 기준 오른쪽으로 이동한 뒤 코너를 돌아 이동하세요.";
        }

        else {

          direction =
            "③ 연결통로 기준 직진 후 코너를 돌아 이동하세요.";
        }

      }

      result =
        "📍 본관 " +
        endInfo.floor +
        "층 이동 안내<br><br>" +

        "① 연결통로를 이용하여 본관으로 이동하세요.<br>";

      if (endInfo.floor === 1) {
        result +=
          "② 계단을 이용하여 1층으로 내려가세요.<br>";
      }

      result +=
        direction +
        FOOTER;
    }

    // =====================================
    // 기타 다른 건물
    // =====================================
    else {

      result =
        "📍 이동 경로 안내<br><br>" +
        startInfo.building +
        " → " +
        endInfo.building +
        "<br><br>" +
        vertical +
        FOOTER;
    }

  }

  document.getElementById("result").innerHTML = result;
}