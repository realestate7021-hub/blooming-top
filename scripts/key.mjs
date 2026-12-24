// 공공데이터포털 인증키 정리: Encoding 키를 넣었거나 앞뒤에 빈칸·따옴표가 섞여도 쓸 수 있게 해요.
// 주소를 만들 때 encodeURIComponent 를 하므로, 여기서는 항상 Decoding 모양으로 돌려줘요.
export function cleanKey(raw) {
  let key = String(raw || '').replace(/\s+/g, '').replace(/^["']+|["']+$/g, '');
  if (/%[0-9a-f]{2}/i.test(key)) {
    try { key = decodeURIComponent(key); console.log('Encoding 인증키라서 Decoding 키로 바꿔 써요'); } catch {}
  }
  if (key && !/^([A-Za-z0-9+/]{86}==|[0-9a-f]{64})$/i.test(key)) console.log('::warning::SERVICE_KEY 모양이 보통의 인증키와 달라요. 키 전체를 복사했는지 확인해 주세요.');
  return key;
}
