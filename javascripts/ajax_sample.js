//変数letの宣言
let number = 0;
//data配列の宣言
let data = [];
//定数videoAreaにgetelementでhtmlのvideoと繋げる
const videoArea = document.getElementById("video");
//定数titleareaにgetelementでhtmlのtitleと繋げる
const titleArea = document.getElementById("title");
//定数contentareaにgetelementでhtmlのcontentと繋げる
const contentArea = document.getElementById("content");
//定数buttonにgetelementでhtmlのbtnと繋げる
const button = document.getElementById('btn');
//getdata関数を実行

function getData() {
  //xmlhttprequestオブジェクトを生成する//これが非同期通信の準備
  const request = new XMLHttpRequest();
  //xmlhttprequestにイベントハンドラを設定して通信の処理を設定する
  request.onreadystatechange = function() {
    //どこまで通信が行ってる？
    if (request.readyState === 4) {
      //通信の結果が成功か失敗か
      if (request.status === 200) {
        //帰ってきたデータをdataの中に代入する
        data = request.response;
        //データが「届いた瞬間」に最初の1回目の表示を行う
        updateView();
      }
    }
  }
  //サーバーにajax.jsonっていうデータをちょうだい！って手紙を送る準備をする
  request.open("GET", "ajax.json");
  //返事が届いたらjson形式にしておいてね
  request.responseType = "json";
  //実際に投函する。
  request.send(null);
}

// 画面を書き換える処理を共通化
function updateView() {
  //titlearea定数をtextcontentで書き換える
  titleArea.textContent = data[number].title;
  //contentareateisuuwotextcontentで書き換える
  contentArea.textContent = data[number].content;
  //videoareaのurlを書き換えたいsetattribute
  videoArea.setAttribute("src", data[number].url);
  //もしnumberが2ならnumberは0にして//じゃなかったらnumberに+!して
  number === 2 ? number = 0 : number++;
}

//changevideo関数の宣言
function changeVideo() {
  //addEventListenerでbuttonをclickされるたびに見張る
  button.addEventListener('click', () => {
    // データがまだ取得できていなければ取得する
    if (data.length === 0) {
      getData();
    } else {
      // すでにデータがある場合は、そのまま画面を切り替える
      updateView();
    }
  });
}

// 最初にchangeVideoのイベント監視を開始する
window.onload = changeVideo;