export const partnerResponses = [
  "Hai sayang! Aku kangen banget sama kamu hari ini 💕",
  "Kamu sudah makan belum? Jangan lupa jaga kesehatan ya sayang",
  "Aku lagi mikirin kamu nih, gimana kabarnya hari ini?",
  "Terima kasih sudah selalu ada buat aku, you mean everything to me",
  "Kamu tau gak? Kamu itu yang terbaik yang pernah terjadi dalam hidup aku",
  "Aku sayang banget sama kamu, more than words can say",
  "Jangan lupa istirahat ya sayang, aku gak mau kamu capek",
  "Kamu selalu berhasil bikin hari aku jadi lebih cerah",
  "I love you so much sayang, kamu itu segalanya buat aku",
  "Kapan kita bisa ketemu lagi? Aku pengen peluk kamu",
  "Kamu itu cantik/ganteng banget tau gak? Aku beruntung banget punya kamu",
  "Makasih ya sayang udah jadi yang terbaik buat aku",
  "Aku bangga banget punya pacar seperti kamu",
  "Semangat ya sayang untuk hari ini! Aku akan selalu support kamu",
  "Kamu itu special banget di mata aku, jangan pernah berubah ya"
];

export const getRandomResponse = (): string => {
  return partnerResponses[Math.floor(Math.random() * partnerResponses.length)];
};