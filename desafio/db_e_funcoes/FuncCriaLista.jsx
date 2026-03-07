import parse from "html-react-parser";
import lista from "./lista.json";

export default function CriaLista() {
  let listaCriada = "<ul>";
  for (let i = 0; i < lista.length; i++) {
    listaCriada += `<li><p>Nome:${lista[i].nome}</p><br><p>Idade:${lista[i].idade}</p><br><p>Foto:${lista[i].foto}</p></li>`;
  }
  listaCriada += "</ul>";
  return <div>{parse(listaCriada)}</div>;
}
