const input = document.getElementById("githubUrl");
const button = document.getElementById("convertBtn");
const result = document.getElementById("result");

// 第三方代理前缀。
// 如果这个地址失效，需要换成当前可用的代理地址。
const proxyPrefix = "https://gh-proxy.com/";

button.addEventListener("click", () => {
  const url = input.value.trim();

  if (
    !url.startsWith("https://github.com/") &&
    !url.startsWith("https://objects.githubusercontent.com/") &&
    !url.startsWith("https://raw.githubusercontent.com/")
  ) {
    result.style.display = "block";
    result.textContent = "请输入 GitHub 相关的下载链接。";
    return;
  }

  const downloadUrl = proxyPrefix + url;

  result.style.display = "block";
  result.innerHTML = `
    <p>生成的下载链接：</p>
    <a href="${downloadUrl}" target="_blank" rel="noopener noreferrer">
      ${downloadUrl}
    </a>
  `;
});
