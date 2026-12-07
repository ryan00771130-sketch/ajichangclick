const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

export async function submitIndexNow({ host, key, urlList }) {
  if (!host || !key || !Array.isArray(urlList) || urlList.length === 0) {
    console.log('[SKIP] IndexNow: 缺少 host / key 或 urlList 为空');
    return;
  }
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, urlList: urlList.slice(0, 10000) })
  });
  console.log(`[IndexNow] HTTP ${res.status} (${urlList.length} URLs)`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('[INFO] 请通过构建后增量脚本传入 { host, key, urlList } 调用 submitIndexNow');
}
