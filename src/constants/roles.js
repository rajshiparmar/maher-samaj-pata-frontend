// export const API_BASE_URL = 'http://localhost:8080/api';
export const API_BASE_URL = "/api";

export const apiRequest = async (endpoint, options = {}, token = "") => {
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: "Bearer " + token } : {}),
    ...(options.headers || {}),
  };
  const response = await fetch(API_BASE_URL + endpoint, {
    ...options,
    headers,
  });
  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.message || "સર્વર સાથે જોડાણ થઈ શક્યું નથી.");
  }
  return response.json();
};

export const ROLE_META = {
  ADMIN: {
    label: "પ્રમુખ / એડમિન",
    badgeClass: "bg-amber-500/25 text-amber-200 border-amber-400/50",
    dotClass: "bg-amber-400",
    permissions: [
      "ભવન હોલ બુકિંગ મંજૂર (Approve) કે નામંજૂર કરવાની સંપૂર્ણ સત્તા",
      "સમાજની અગત્યની સૂચનાઓ મૂકવી અને દૂર કરવી",
      'સભ્યોને "કમિટી સભ્ય" અને "સમાજ સભ્ય" નો હોદ્દો આપવાની તથા દૂર કરવાની સત્તા',
    ],
  },
  COMMITTEE: {
    label: "કમિટી સભ્ય",
    badgeClass: "bg-sky-500/20 text-sky-200 border-sky-400/40",
    dotClass: "bg-sky-400",
    permissions: [
      "સમાજની નવી સૂચનાઓ અને કાર્યક્રમ જાહેર કરવા",
      "તમામ હોલ બુકિંગ અરજીઓ અને સંપૂર્ણ વિગતો જોવી",
      'સામાન્ય સભ્યોને "સમાજ સભ્ય" નો હોદ્દો આપવાની તથા દૂર કરવાની સત્તા',
    ],
  },
  MEMBER: {
    label: "સમાજ સભ્ય",
    badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    dotClass: "bg-emerald-400",
    permissions: [
      "લગ્ન કે સામાજિક પ્રસંગ માટે ભવન બુકિંગ અરજી કરવી તથા સંપૂર્ણ બુકિંગ વિગતો જોવી",
      "સમાજની તમામ સૂચનાઓ અને કાર્યક્રમોની માહિતી મેળવવી",
      "ગામના સભ્યો અને કારોબારી કમિટીના મોબાઈલ નંબર અને સંપર્ક યાદી જોવી",
    ],
  },
  NORMAL: {
    label: "સામાન્ય સભ્ય",
    badgeClass: "bg-stone-500/25 text-stone-200 border-stone-400/40",
    dotClass: "bg-stone-300",
    permissions: [
      "લગ્ન કે સામાજિક પ્રસંગ માટે નવું ભવન બુકિંગ અરજી ફોર્મ ભરવું",
      "ભવન કઈ તારીખે બુક થયેલ છે તે તારીખ જોવી",
      "સમાજની જાહેર સૂચનાઓ અને સભ્યોની પ્રાથમિક યાદી જોવી",
    ],
  },
};
