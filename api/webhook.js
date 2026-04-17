import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAV91_-sn9NZP_c732VZanwiv13XhYxZ9M",
  authDomain: "jogo-vivo.firebaseapp.com",
  projectId: "jogo-vivo"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default async function handler(req, res) {
  if (req.method === "POST") {

    const data = req.body;

    await setDoc(doc(db, "jogo", "live"), {
      cantos_favor: Number(data.cantos_favor) || 0,
      cantos_contra: Number(data.cantos_contra) || 0,
      remates_favor: Number(data.remates_favor) || 0,
      remates_contra: Number(data.remates_contra) || 0,
      livres_favor: Number(data.livres_favor) || 0,
      livres_contra: Number(data.livres_contra) || 0,
      cartoes_favor: Number(data.cartoes_favor) || 0,
      cartoes_contra: Number(data.cartoes_contra) || 0,
      passes_certos: Number(data.passes_certos) || 0,
      passes_errados: Number(data.passes_errados) || 0
    });

    return res.status(200).json({ ok: true });
  }

  res.status(405).send("Only POST allowed");
}
