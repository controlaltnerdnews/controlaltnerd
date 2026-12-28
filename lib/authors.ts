export interface AuthorProfile{slug:string;name:string;role:string;bio:string;instagram?:string}
export const AUTHORS:AuthorProfile[]=[
 {slug:"bruno",name:"Bruno",role:"Cofundador, apresentador do podcast e editor-chefe de mídias sociais",bio:"Apresenta o podcast Ctrl+Alt+Nerd e comanda as mídias sociais do projeto.",instagram:"underbrunoath"},
 {slug:"dani",name:"Dani",role:"Cofundador e participante do podcast",bio:"Participa do podcast Ctrl+Alt+Nerd e da construção do portal.",instagram:"hijodenena"},
 {slug:"lufe",name:"Lufe",role:"Cofundador, participante do podcast e editor-chefe do portal",bio:"Participa do podcast e edita o portal Ctrl+Alt+NERD.",instagram:"lufeleal"},
 {slug:"bruno-godoy",name:"Bruno Godoy",role:"Autor",bio:"Autor de análises no Ctrl+Alt+NERD."},
 {slug:"equipe",name:"Equipe CTRL+ALT+NERD",role:"Redação do portal",bio:"Matérias produzidas coletivamente pela equipe do Ctrl+Alt+NERD, com fontes citadas em cada texto."},
];
export const authorBySlug=(s:string)=>AUTHORS.find(a=>a.slug===s);
export const authorSlugForName=(n:string)=>AUTHORS.find(a=>a.name.toLowerCase()===n.trim().toLowerCase())?.slug||"equipe";
