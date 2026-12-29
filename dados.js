// ============================================================
// Imobiliária Dinâmika — dados do site (AMOSTRA)
// Contatos e imóveis: catálogo do WhatsApp (34) 99154-1662 e Instagram @imobiliariadinamika_ (dez/2026).
// No painel (admin.html) dá para apagar e cadastrar os imóveis.
// ============================================================
window.NK_CONFIG = {
  nome: "Imobiliária Dinâmika",
  whatsapp: "5534991541662",          // (34) 99154-1662, dos posts deles
  whatsappTexto: "(34) 99154-1662",
  whatsapp2: "5534991887730",         // (34) 99188-7730, segundo número do post de set/2025
  whatsapp2Texto: "(34) 99188-7730",
  email: "imobiliariadinamika847@gmail.com",   // do bio.site deles, 29/12/2026
  endereco: "Rua Gerson Coutinho, 222 · Centro · Coromandel-MG",   // perfil do WhatsApp deles, 29/12/2026
  instagram: "imobiliariadinamika_",
  threads: "",
  // Posts do Instagram deles mostrados no site (o código do link instagram.com/p/CODIGO)
  postsInstagram: ["Dgpg-bfRJxT", "DgX2M8qh8_N", "Df5FsqLD4o2"],
  cidade: "Coromandel-MG",
  frase: "Desde 2014 realizando sonhos. Compra, venda, locação, administração e assessoria imobiliária.",
  premio: "Desde 2014 em Coromandel",
  // Equipe mostrada no site até a imobiliária publicar a dela no painel (aba "Site e equipe").
  equipe: [
    { id: "eq1", nome: "Amanda", cargo: "", foto: "fotos/pessoa-amanda.webp?6" },
    { id: "eq2", nome: "Sônia", cargo: "", foto: "fotos/pessoa-sonia.webp?6" },
    { id: "eq3", nome: "Natal", cargo: "", foto: "fotos/pessoa-natal.webp?6" },
    { id: "eq4", nome: "Renato", cargo: "", foto: "fotos/pessoa-renato.webp?6" },
    { id: "eq5", nome: "Paulo", cargo: "", foto: "fotos/pessoa-paulo.webp?6" }
  ],
  fotoEquipe: true,                    // fotos/equipe-recorte.webp e fotos/dk-equipe.webp, do Instagram deles
  creci: "",                           // PENDENTE: CRECI da imobiliária
  amostra: true,                       // mostra a faixa "site de demonstração"
  // Centro do mapa (Coromandel-MG) e posição aproximada dos bairros de EXEMPLO.
  // No painel, cada imóvel pode ser marcado no ponto exato com um toque no mapa.
  mapaCentro: [-18.4733, -47.2003],
  bairrosMapa: {
    "Centro": [-18.4733, -47.2003],
    "Bairro Novo": [-18.4668, -47.1935],
    "Jardim das Flores": [-18.4802, -47.1938],
    "Vila Esperança": [-18.4790, -47.2085],
    "Zona rural": [-18.4950, -47.2250]
  }
};

window.NK_IMOVEIS_EXEMPLO = [
  // Do catálogo do WhatsApp (34) 99154-1662, lido em 29/12/2026: bairro, preço e fotos conferidos lá.
  {
    id: "dk1", finalidade: "aluguel", tipo: "casa", criadoEm: "2026-11-30",
    titulo: "Casa 3 quartos com suíte e área gourmet", bairro: "Dona Lucinha",
    preco: 4800, quartos: 3, banheiros: 2, vagas: 2, area: 0,
    descricao: "Casa com 3 quartos, sendo 1 suíte; sala integrada à cozinha; banheiro social; área gourmet com churrasqueira e pia e garagem para 2 carros. Aluguel de R$ 4.800,00 por mês.",
    destaque: true, fotos: ["fotos/cat-dk1-1.webp", "fotos/cat-dk1-2.webp", "fotos/cat-dk1-3.webp", "fotos/cat-dk1-4.webp", "fotos/cat-dk1-5.webp", "fotos/cat-dk1-6.webp", "fotos/cat-dk1-7.webp", "fotos/cat-dk1-8.webp", "fotos/cat-dk1-9.webp", "fotos/cat-dk1-10.webp"], video: "https://www.instagram.com/reel/DgX2M8qh8_N/"
  },
  {
    id: "dk8", finalidade: "aluguel", tipo: "casa", criadoEm: "2026-12-07",
    titulo: "Casa ampla 4 quartos com 2 suítes e área externa", bairro: "Centro",
    preco: 2200, quartos: 4, banheiros: 3, vagas: 2, area: 0,
    descricao: "Casa com 4 quartos, sendo 2 suítes; banheiro social; sala; cozinha; despensa; lavanderia; ampla área externa e garagem para 2 carros. Aluguel de R$ 2.200,00 por mês.",
    destaque: true, fotos: ["fotos/cat-dk8-1.webp", "fotos/cat-dk8-2.webp", "fotos/cat-dk8-3.webp", "fotos/cat-dk8-4.webp", "fotos/cat-dk8-5.webp", "fotos/cat-dk8-6.webp", "fotos/cat-dk8-7.webp", "fotos/cat-dk8-8.webp", "fotos/cat-dk8-9.webp", "fotos/cat-dk8-10.webp"], video: "https://www.instagram.com/reel/Dgpg-bfRJxT/"
  },
  {
    id: "dk10", finalidade: "aluguel", tipo: "casa", criadoEm: "2026-12-29",
    titulo: "Casa 2 quartos com varanda e garagem", bairro: "Residencial Liberdade",
    preco: 1300, quartos: 2, banheiros: 1, vagas: 1, area: 0,
    descricao: "Casa com 2 quartos, sala, cozinha, banheiro, lavanderia, varanda e garagem para 1 carro (sem cobertura). Aluguel de R$ 1.300,00 por mês.",
    destaque: true, fotos: ["fotos/cat-dk10-1.webp", "fotos/cat-dk10-2.webp", "fotos/cat-dk10-3.webp", "fotos/cat-dk10-4.webp", "fotos/cat-dk10-5.webp", "fotos/cat-dk10-6.webp"]
  },
  {
    id: "dk3", finalidade: "aluguel", tipo: "casa", criadoEm: "2026-11-24",
    titulo: "Casa de fundo com 2 quartos e garagem", bairro: "Centro",
    preco: 800, quartos: 2, banheiros: 1, vagas: 1, area: 0,
    descricao: "Casa de fundo com 2 quartos, sala, cozinha, banheiro, lavanderia e garagem. Aluguel de R$ 800,00 por mês.",
    destaque: true, fotos: ["fotos/cat-dk3-1.webp", "fotos/cat-dk3-2.webp", "fotos/cat-dk3-3.webp", "fotos/cat-dk3-4.webp", "fotos/cat-dk3-5.webp", "fotos/cat-dk3-6.webp", "fotos/cat-dk3-7.webp"], video: "https://www.instagram.com/reel/DgH-OEux9nf/"
  },
  {
    id: "dk9", finalidade: "aluguel", tipo: "casa", criadoEm: "2026-12-29",
    titulo: "Casa de fundo com 2 quartos", bairro: "Centro",
    preco: 800, quartos: 2, banheiros: 1, vagas: 0, area: 0,
    descricao: "Casa de fundo com 2 quartos, sala, cozinha, banheiro e lavanderia. Não possui garagem. Aluguel de R$ 800,00 por mês.",
    destaque: true, fotos: ["fotos/cat-dk9-1.webp", "fotos/cat-dk9-2.webp", "fotos/cat-dk9-3.webp", "fotos/cat-dk9-4.webp"]
  },
  // Só no Instagram (out a nov/2026): NÃO estão no catálogo do WhatsApp. Confirmar se ainda estão disponíveis.
  // O post não diz o bairro ("Coromandel"); sem preço no post = "Valor sob consulta".
  {
    id: "dk2", finalidade: "aluguel", tipo: "comercial", criadoEm: "2026-11-26",
    titulo: "Ponto comercial com balcão e área verde", bairro: "Coromandel",
    preco: 3800, quartos: 0, banheiros: 1, vagas: 0, area: 0,
    descricao: "Amplo espaço comercial com balcão de atendimento, pia de apoio, espaço para cozinha, banheiro, cômodo adicional, mini lavanderia e área verde nos fundos. Aluguel de R$ 3.800,00 por mês.",
    destaque: false, fotos: ["fotos/dk-DgN2b-6vl6Z.webp"], video: "https://www.instagram.com/reel/DgN2b-6vl6Z/"
  },
  {
    id: "dk4", finalidade: "aluguel", tipo: "casa", criadoEm: "2026-11-14",
    titulo: "Casa espaçosa 3 quartos com despensa", bairro: "Coromandel",
    preco: 1620, quartos: 3, banheiros: 2, vagas: 1, area: 0,
    descricao: "Casa espaçosa, com ambientes bem distribuídos: 3 quartos, sendo 1 suíte; banheiro social; sala; copa; cozinha; despensa; lavanderia; cômodo externo com banheiro externo e garagem para 1 carro. Aluguel de R$ 1.620,00 por mês.",
    destaque: false, fotos: ["fotos/dk-DfuT18tM1Se.webp"], video: "https://www.instagram.com/reel/DfuT18tM1Se/"
  },
  {
    id: "dk5", finalidade: "aluguel", tipo: "casa", criadoEm: "2026-11-11",
    titulo: "Casa 3 quartos com suíte e copa", bairro: "Coromandel",
    preco: 1100, quartos: 3, banheiros: 2, vagas: 1, area: 0,
    descricao: "Casa confortável e com ótima localização: 3 quartos, sendo 1 suíte; sala; cozinha; copa; banheiro social; lavanderia e garagem para 1 carro. Aluguel de R$ 1.100,00 por mês.",
    destaque: false, fotos: ["fotos/dk-DfmZ8Vgs3j2.webp"], video: "https://www.instagram.com/reel/DfmZ8Vgs3j2/"
  },
  {
    id: "dk6", finalidade: "aluguel", tipo: "casa", criadoEm: "2026-10-16",
    titulo: "Sobrado 3 quartos com 2 vagas", bairro: "Coromandel",
    preco: 0, quartos: 3, banheiros: 3, vagas: 2, area: 0,
    descricao: "Sobrado para aluguel: 3 quartos, sendo uma suíte; sala; cozinha com armários; área de claridade; lavanderia; 2 banheiros sociais e garagem para 2 carros.",
    destaque: false, fotos: ["fotos/dk-Dej2NDRx4z6.webp"], video: "https://www.instagram.com/reel/Dej2NDRx4z6/"
  },
  {
    id: "dk7", finalidade: "aluguel", tipo: "casa", criadoEm: "2026-10-07",
    titulo: "Casa alto padrão com piscina", bairro: "Coromandel",
    preco: 0, quartos: 3, banheiros: 2, vagas: 2, area: 0,
    descricao: "Casa de alto padrão para aluguel: 3 quartos, sendo uma suíte; sala; banheiro social; cozinha com armários, cooktop, churrasqueira e despensa; área de lazer com piscina e lavabo; lavanderia e garagem para 2 carros.",
    destaque: false, fotos: ["fotos/dk-DeMR9JeRWoa.webp"], video: "https://www.instagram.com/reel/DeMR9JeRWoa/"
  }
];
