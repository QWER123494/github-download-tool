const video = document.getElementById("video");
const msg = document.getElementById("msg");
const startBtn = document.getElementById("startBtn");

async function tryAutoPlay() {
  try {
    await video.play();
    video.style.display = "block";
    startBtn.style.display = "none";
    msg.textContent = "正在播放！";
  } catch (err) {
    video.style.display = "none";
    msg.textContent = "点击下面按钮开始！";
    console.error(err);
  }
}

startBtn.addEventListener("click", async () => {
  try {
    video.style.display = "block";
    await video.play();
    startBtn.style.display = "none";
    msg.textContent = "正在播放！";
  } catch (err) {
    msg.textContent = "播放失败，请检查视频文件！";
    console.error(err);
  }
});

video.addEventListener("play", () => {
  msg.textContent = "正在播放！";
});

tryAutoPlay();
