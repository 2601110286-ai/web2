export const destinations = [
  { id: 1, name: "Jeju Ocean Road", type: "ocean", tag: "바다", icon: "🌊", cost: 180000, color: "linear-gradient(135deg,#6dd5ed,#2193b0)", image: "https://images.unsplash.com/photo-1542897644-e04428948020?auto=format&fit=crop&w=700&q=80", desc: "푸른 바다와 해안도로를 따라 여유롭게 달리는 제주 감성 코스입니다.", keywords: "제주 바다 해안 힐링" },
  { id: 2, name: "Seoul Night Walk", type: "city", tag: "도시", icon: "🏙", cost: 90000, color: "linear-gradient(135deg,#667eea,#764ba2)", image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=700&q=80", desc: "야경, 전시, 맛집을 한 번에 즐길 수 있는 도심 산책 코스입니다.", keywords: "서울 도시 야경 전시" },
  { id: 3, name: "Gangneung Cafe Trip", type: "healing", tag: "힐링", icon: "☕", cost: 130000, color: "linear-gradient(135deg,#f6d365,#fda085)", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80", desc: "바다 근처 카페와 산책길을 중심으로 구성한 감성 휴식 여행입니다.", keywords: "강릉 카페 바다 휴식" },
  { id: 4, name: "Seorak Forest Day", type: "nature", tag: "자연", icon: "⛰", cost: 150000, color: "linear-gradient(135deg,#11998e,#38ef7d)", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80", desc: "숲길과 전망대를 걸으며 자연을 느끼는 산책형 여행 코스입니다.", keywords: "설악산 숲 산 자연" },
  { id: 5, name: "Busan Blue Weekend", type: "ocean", tag: "바다", icon: "🚆", cost: 170000, color: "linear-gradient(135deg,#4facfe,#00f2fe)", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80", desc: "기차를 타고 떠나는 부산 바다, 시장, 야경 주말 코스입니다.", keywords: "부산 바다 기차 야경" },
  { id: 6, name: "Jeonju Slow Picnic", type: "healing", tag: "힐링", icon: "🍱", cost: 110000, color: "linear-gradient(135deg,#ffecd2,#fcb69f)", image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=700&q=80", desc: "한옥마을과 로컬 음식을 천천히 즐기는 하루 피크닉 코스입니다.", keywords: "전주 한옥 음식 피크닉" }
];

export function won(value) {
  return value.toLocaleString("ko-KR") + "원";
}
