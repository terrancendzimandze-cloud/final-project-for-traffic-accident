// Taichung City Traffic Camera Data
// Source: 臺中市交通影像靜態資訊 (Taichung City Open Data)

const cameras = [
  { id: "C000001", name: "中清路/環中路", lat: 24.1996255, lng: 120.6555749, url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000001" },
  { id: "C000002", name: "中清路/經貿七路", lat: 24.193044,  lng: 120.659754,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000002" },
  { id: "C000003", name: "中清路/黎明路",   lat: 24.196646,  lng: 120.657409,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000003" },
  { id: "C000005", name: "臺灣大道/黎明路", lat: 24.171274,  lng: 120.636459,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000005" },
  { id: "C000006", name: "臺灣大道/朝富路", lat: 24.16926,   lng: 120.638846,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000006" },
  { id: "C000008", name: "河南路/福星路",   lat: 24.174301,  lng: 120.647832,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000008" },
  { id: "C000016", name: "臺灣大道/文心路", lat: 24.162774,  lng: 120.649593,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000016" },
  { id: "C000017", name: "臺灣大道/大墩路", lat: 24.160677,  lng: 120.653237,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000017" },
  { id: "C000018", name: "臺灣大道/英才路", lat: 24.153033,  lng: 120.666961,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000018" },
  { id: "C000019", name: "安和路/朝馬路",   lat: 24.1740045, lng: 120.6221523, url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000019" },
  { id: "C000021", name: "臺灣大道/環中路", lat: 24.17308,   lng: 120.633788,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000021" },
  { id: "C000023", name: "河南路/西屯路",   lat: 24.172488,  lng: 120.645578,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000023" },
  { id: "C000025", name: "臺灣大道/忠明路", lat: 24.157111,  lng: 120.659485,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000025" },
  { id: "C000026", name: "臺灣大道/民權路", lat: 24.151078,  lng: 120.669948,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000026" },
  { id: "C000028", name: "中清路/五權路",   lat: 24.151248,  lng: 120.67724,   url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000028" },
  { id: "C000301", name: "凱旋路/黎明路",   lat: 24.19378,   lng: 120.648885,  url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000301" },
  { id: "C000307", name: "凱旋路/大鵬路",   lat: 24.17821,   lng: 120.65183,   url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000307" },
  { id: "C000309", name: "大鵬路/中科路",   lat: 24.17817,   lng: 120.65536,   url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000309" },
  { id: "C000314", name: "中科路/黎明路",   lat: 24.19546,   lng: 120.65327,   url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000314" },
  { id: "C000347", name: "環中路/西屯路",   lat: 24.1819795, lng: 120.6358413, url: "https://motoretag.taichung.gov.tw/ATIS_TCC/Device/Showcctv?id=C000347" },
];
