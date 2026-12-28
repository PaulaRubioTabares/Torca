import imgPinus from "../../../assets/img/Article 1.jpg";
import imgAgapanthus from "../../../assets/img/Article 2.jpg";
import imgfeijoa from "../../../assets/img/Article 3.jpg";
import imgAcca from "../../../assets/img/Article 4.jpg";
import imgRosalArbustivo from "../../../assets/img/Article 5.jpg";
import imgPino from "../../../assets/img/Article 6.jpeg";

export const dataMainLayout = [
    {
        id: 1,
        nombre: "Pinus",
        fecha: "24/02/2026",
        image: imgPinus,
        texto: "Pinus ponderosa, comúnmente conocido como el pino ponderosa o pino amarillo occidental",
        ref: "https://en.wikipedia.org/wiki/Pinus_ponderosa",
    },
    {
        id: 2,
        nombre: "Agapanthus africanus",
        fecha: "24/02/2026",
        image: imgAgapanthus,
        texto: "Se trata de una planta herbácea que posee un tallo corto tiene varias hojas alargadas,",
        ref: "https://es.wikipedia.org/wiki/Agapanthus_africanus",
    },
    {
        id: 3,
        nombre: "Acca sellowiana",
        fecha: "24/02/2026",
        image: imgfeijoa,
        texto: "La feijoa (como se le conoce en Colombia)",
        ref: "https://es.wikipedia.org/wiki/Acca_sellowiana",
    },
    {
        id: 4,
        nombre: "Rosal arbustivo",
        fecha: "24/02/2026",
        image: imgAcca,
        texto: "Arbusto, arbustivo o rosal de parque, es un grupo de cultivares de rosas modernas de jardín.",
        ref: "https://es.wikipedia.org/wiki/Arbusto_(rosa)",
    },
    {
        id: 5,
        nombre: "Rosal arbustivo",
        fecha: "24/02/2026",
        image: imgRosalArbustivo,
        texto: "Arbusto, arbustivo o rosal de parque, es un grupo de cultivares de rosas modernas de jardín.",
        ref: "https://es.wikipedia.org/wiki/Arbusto_(rosa)",
    },
    {
        id: 6,
        nombre: "Pinus",
        fecha: "24/02/2026",
        image: imgPino,
        texto: "Pinus ponderosa, comúnmente conocido como el pino ponderosa Pinus ponderosa, comúnmente conocido como el pino ponderosa",
        ref: "https://en.wikipedia.org/wiki/Pinus_ponderosa",
    },
];

export interface typeDataMainLayout {
    id: number;
    nombre: string;
    fecha: string;
    image: string;
    texto: string;
    ref: string;
}
