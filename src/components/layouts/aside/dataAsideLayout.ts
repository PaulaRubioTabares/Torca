import Cartucho from "../../../assets/img/Aside 3.jpg";
import Fotinia from "../../../assets/img/Aside 2.jpg";
import Cipres from "../../../assets/img/Aside 1.jpg";

export const dataAside = [
    {
        id: 1,
        nombre: "Cartucho, Alcatraz",
        image: Cartucho,
    },
    {
        id: 2,
        nombre: "Fotínia (Photinia)",
        image: Fotinia,
    },
    {
        id: 3,
        nombre: "El Ciprés",
        image: Cipres,
    },
];

export interface typeDataAside {
    id: number;
    nombre: string;
    image: string;
}
