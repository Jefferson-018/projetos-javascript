/* 
    Variável - Pedacinho de memória
    que eu posso guardar o que eu quiser

    Função - Pedacinho de código QUE só EXECUTA
    Quando é chamado

    Algoritmo - Receita do Bolo
    Lógica de Programação -  Fazer o bolo

    // Algoritmo do nosso sistema
    // Lógica de programação

    [x] Saber quem é o botão
    [x] Saber quando o botão foi clicado
    [x] Saber quem é o textarea  
    [x] Pegar o que tem dentro dele
    [x] Enviar para a IA
    [x] Pegar a resposta da IA e colocar na tela 
    [ ] Estilizar a resposta     

    // Ir no HTML e pegar o botão
    // HTML = document (documento)
    // Selecionar (querySelector)
    // Quem ? Botão
    // Apelido para o botão - classes(class) = .
    fetch - ferramenta do JS para se comunicar com o servidor
*/

// Descobri que é o botao
let botao = document.querySelector(".botao-gerar")
let endereco = "https://api.groq.com/openai/v1/chat/completions"

// Criei a funcao que será chamada quando clicar 
// no botao

async function gerarCodigo() {
    let caixaTexto = document.querySelector(".caixa-texto")
    let textoUsuario = caixaTexto.value
    if (!textoUsuario) return;

    let blocoCodigo = document.querySelector(".bloco-codigo")
    let resultadoCodigo = document.querySelector(".resultado-codigo")

    // Estado de carregamento
    botao.textContent = "Gerando... ⏳"
    botao.disabled = true
    blocoCodigo.textContent = "Aguarde, a IA está desenhando..."
    
    try {
        let resposta = await fetch(endereco, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // ATENÇÃO: NÃO ENVIE SUA CHAVE REAL PRO GITHUB! 
                // Coloque sua chave apenas para testar no seu PC e não salve ela no commit do git.
                "Authorization": "Bearer INSIRA_SUA_CHAVE_AQUI" 
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                temperature: 0.2, // Deixando a IA mais precisa e menos inventiva
                messages: [
                    {
                        role: "system",
                        content: "Você é um excelente desenvolvedor Frontend e gerador de código HTML/CSS. Suas regras: 1) Responda SOMENTE com o código puro. NUNCA use markdown (```) e NUNCA dê explicações. 2) Crie o CSS todo dentro da tag <style> e coloque o HTML logo abaixo. Não inclua as tags <html>, <head> ou <body>. 3) Crie layouts modernos e os centralize na tela (vh/vw). 4) SE o usuário pedir algo 'pingando' ou 'quicando', crie uma pequena base/chão visual (como uma sombra) e faça a animação bater de forma realista nesse 'chão', não deixando o objeto sair da tela para baixo (controle bem o translateY)."
                    },
                    {
                        role: "user",
                        content: textoUsuario
                    }
                ]
            })
        })

        let dados = await resposta.json()

        if (!resposta.ok) {
            throw new Error(dados.error?.message || "Erro na API da Groq");
        }

        let resultado = dados.choices[0].message.content
        
        // Proteção extra caso a IA retorne marcação de markdown mesmo com o prompt
        resultado = resultado.replace(/```html/gi, "").replace(/```css/gi, "").replace(/```/g, "").trim()

        blocoCodigo.textContent = resultado
        resultadoCodigo.srcdoc = resultado
    } catch (error) {
        console.error("Erro detalhado:", error)
        if (error.message.includes("key aqui") || error.message.includes("Invalid API Key")) {
            blocoCodigo.textContent = "Erro: Você esqueceu de colocar a sua Chave (API Key) da Groq no código na linha 'Bearer <key aqui>'."
        } else {
            blocoCodigo.textContent = "Ocorreu um erro: " + error.message
        }
    } finally {
        botao.textContent = "Gerar Código ⚡️"
        botao.disabled = false
    }
}

// ficar de olho no botao, quando clicado chamar o gerarCodigo
botao.addEventListener("click", gerarCodigo)


// vizinho curioso (addEventListener)
// adicionar ouvinte de eventos
// Evento = clique, digitei...


