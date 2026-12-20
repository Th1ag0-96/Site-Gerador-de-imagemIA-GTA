let nome = document.querySelector(".nome_personagem")
let personagem = document.querySelector(".imagem_personagem")

function escolherPersonagem(nomePersonagem, imagemPersonagem, corNomePersonagem) {
	nome.innerHTML = nomePersonagem
	// innerHTML = Colocar algo dentro do HTML
	personagem.src = imagemPersonagem
	// src = colocar algo dentro do src da imagem
	nome.style.color = corNomePersonagem
}

function trocarFundo(fundoImagem){
	document.body.style.backgroundImage = "url('" + fundoImagem + "')"
	// document.body = o <body> da página (onde está o fundo)
	// style.backgroundImage = muda o background-image pelo JS
	// o url('...') precisa estar escrito igual no CSS, por isso a concatenação
}

function verificarNome(evento){
	let nomeDigitado = document.getElementById("nomeUsuario").value
	// .trim() tira os espaços das pontas, pra "   " (só espaços) contar como vazio
	if (nomeDigitado.trim() === "") {
		evento.preventDefault()
		// preventDefault = cancela o que o clique ia fazer (abrir a escolha de foto)
		alert("Digite seu nome antes de escolher a foto!")
	}
}

function lerFoto(foto) {
	let leitor = new FileReader() // FileReader = Leitor de arquivos
	leitor.readAsDataURL(foto.files[0]) //readAsDataURL = Fiz a leitura da foto, e converti em URL (link)

	leitor.onload = async function(){

			let desenhoIA = await puter.ai.txt2img("Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenário, sem chão e sem sombra.",
			{
				model: "replicate:openai/gpt-image-2.5-flare",
				provider: "openai",
				input_image: leitor.result,
				quality: "medium",
				providerOptions: { background: "transparent" }

			})
			
			let nomeDigitado = document.getElementById("nomeUsuario").value
			escolherPersonagem(nomeDigitado, desenhoIA, '#ffffff')
}
}