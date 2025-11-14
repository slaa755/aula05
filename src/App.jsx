import React from "react";


function Contato({ contato }) {
return (
<div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
<p><strong>Nome:</strong> {contato.nome}</p>
<p><strong>Telefone:</strong> {contato.telefone}</p>
<p><strong>Email:</strong> {contato.email}</p>
</div>
);
}


export default function App() {
const contatos = [
{ id: 1, nome: "Ana", telefone: "1111-1111", email: "ana@email.com" },
{ id: 2, nome: "Bruno", telefone: "2222-2222", email: "bruno@email.com" },
{ id: 3, nome: "Carla", telefone: "333" + "3-3333", email: "carla@email.com" }
];


return (
<div>
<h1>Agenda de Contatos</h1>
{contatos.map((c) => (
<Contato key={c.id} contato={c} />
))}
</div>
);
}