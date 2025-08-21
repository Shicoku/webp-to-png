const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const outputImg = document.getElementById("outputImg");

// D&Dでのスタイル変更
dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropZone.classList.add("highlight");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("highlight");
});

// ファイルがドロップされたとき
dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropZone.classList.remove("highlight");

  const file = event.dataTransfer.files[0];
  if (file) {
    handleFile(file);
  }
});

// クリックでも選択可能
dropZone.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) {
    handleFile(file);
  }
});

// ファイル処理
function handleFile(file) {
  if (!file.type.startsWith("image/webp")) {
    alert("WebP画像を選択してください");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");

      ctx.drawImage(img, 0, 0, img.width, img.height);

      // PNG に変換
      const pngDataUrl = canvas.toDataURL("image/png");

      // img タグにセット
      outputImg.src = pngDataUrl;
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// PNGを保存（preload.js経由でメインプロセスへ）
document.getElementById("saveBtn").addEventListener("click", function () {
  const pngDataUrl = outputImg.src;
  if (!pngDataUrl.startsWith("data:image/png")) return;
  window.myAPI.savePng(pngDataUrl);
});
