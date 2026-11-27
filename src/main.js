import './style.css'

const WHATSAPP = '5515998023795'

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`

document.querySelector('#app').innerHTML = `
<header class="header">
  <div class="container nav">
    <a href="#inicio" class="logo">
      💚 ONG Esperança
    </a>

    <nav>
      <a href="#inicio">Início</a>
      <a href="#sobre">Sobre</a>
      <a href="#projetos">Projetos</a>
      <a href="#doacoes">Doações</a>
      <a href="#contato">Contato</a>
    </nav>
  </div>
</header>

<main>

<section class="hero" id="inicio">
  <div class="hero-content">
    <span class="tag">JUNTOS FAZEMOS A DIFERENÇA</span>

    <h1>Juntos podemos<br>
    <span>transformar vidas!</span></h1>

    <p>
      Pequenas atitudes podem gerar grandes mudanças.
      Faça parte dessa transformação e ajude a construir
      um futuro melhor para todos.
    </p>

    <div class="hero-buttons">
      <a href="#projetos" class="btn-primary">
        Conheça nossos projetos
      </a>

      <a href="#doacoes" class="btn-secondary">
        Quero ajudar 💚
      </a>
    </div>
  </div>
</section>

<section class="section" id="sobre">
  <div class="container">
    <div class="section-title">
      <span>QUEM SOMOS</span>
      <h2>Sobre nós</h2>
    </div>

    <div class="sobre-grid">
      <div class="sobre-image"></div>

      <div class="sobre-text">
        <h3>Espalhando esperança e solidariedade</h3>

        <p>
          Somos uma organização dedicada a ajudar pessoas,
          promover solidariedade e construir um futuro mais
          justo e acolhedor.
        </p>

        <p>
          Acreditamos que cada pessoa pode contribuir para
          transformar a realidade de alguém. Por meio de ações
          sociais, acolhimento e projetos comunitários,
          buscamos levar esperança a quem precisa.
        </p>

        <a href="#contato" class="btn-primary">
          Faça parte dessa missão
        </a>
      </div>
    </div>
  </div>
</section>

<section class="projetos section" id="projetos">
  <div class="container">
    <div class="section-title">
      <span>NOSSAS AÇÕES</span>
      <h2>Projetos que transformam vidas</h2>
      <p>Conheça nossas iniciativas.</p>
    </div>

    <div class="cards">

      <article class="card">
        <div class="card-image image1"></div>

        <div class="card-content">
          <span class="card-icon">🍲</span>
          <h3>Alimentação Solidária</h3>

          <p>
            Distribuição de alimentos e refeições para
            famílias em situação de vulnerabilidade.
          </p>

          <a class="card-link"
             href="${whatsappLink('Olá! Gostaria de saber mais sobre o projeto Alimentação Solidária.')}">
             Saiba mais →
          </a>
        </div>
      </article>

      <article class="card">
        <div class="card-image image2"></div>

        <div class="card-content">
          <span class="card-icon">📚</span>
          <h3>Educação e Futuro</h3>

          <p>
            Incentivo à educação, aprendizagem e oportunidades
            para crianças e jovens.
          </p>

          <a class="card-link"
             href="${whatsappLink('Olá! Gostaria de saber mais sobre o projeto Educação e Futuro.')}">
             Saiba mais →
          </a>
        </div>
      </article>

      <article class="card">
        <div class="card-image image3"></div>

        <div class="card-content">
          <span class="card-icon">🤝</span>
          <h3>Apoio às Famílias</h3>

          <p>
            Acolhimento, apoio social e ações para fortalecer
            famílias e comunidades.
          </p>

          <a class="card-link"
             href="${whatsappLink('Olá! Gostaria de saber mais sobre o projeto Apoio às Famílias.')}">
             Saiba mais →
          </a>
        </div>
      </article>

    </div>
  </div>
</section>

<section class="doacoes section" id="doacoes">
  <div class="container">
    <div class="section-title">
      <span>DOE ESPERANÇA</span>
      <h2>Ajude a transformar vidas</h2>

      <p>
        Toda contribuição pode fazer a diferença.
        Você pode ajudar com dinheiro, alimentos,
        roupas, materiais escolares ou seu tempo.
      </p>
    </div>

    <div class="donation-grid">

      <div class="donation-card">
        <div class="donation-icon">💚</div>
        <h3>Doação financeira</h3>

        <p>
          Sua contribuição ajuda a manter nossos projetos
          e atender pessoas que precisam.
        </p>

        <div class="pix-box">
          <strong>PIX da ONG</strong>

          <p id="pix-key">
            15998023795
          </p>

          <button class="btn-primary" id="copy-pix">
            Copiar chave PIX
          </button>
        </div>
      </div>

      <div class="donation-card">
        <div class="donation-icon">🎁</div>
        <h3>Doações de produtos</h3>

        <p>
          Também recebemos alimentos, roupas, brinquedos,
          produtos de higiene e materiais escolares.
        </p>

        <a class="btn-primary"
           href="${whatsappLink('Olá! Gostaria de fazer uma doação de produtos para a ONG Esperança.')}">
          Quero doar produtos
        </a>
      </div>

      <div class="donation-card">
        <div class="donation-icon">🙋</div>
        <h3>Seja voluntário</h3>

        <p>
          Compartilhe seu talento, seu tempo e sua vontade
          de ajudar.
        </p>

        <a class="btn-primary"
           href="${whatsappLink('Olá! Tenho interesse em ser voluntário na ONG Esperança.')}">
          Quero ser voluntário
        </a>
      </div>

    </div>
  </div>
</section>

<section class="impacto">
  <div class="container impacto-content">
    <div>
      <span>FAÇA PARTE DA MUDANÇA</span>

      <h2>Uma pequena atitude<br>
      pode mudar uma vida.</h2>

      <p>
        Sua participação é importante.
        Junte-se a nós nessa corrente de solidariedade!
      </p>
    </div>

    <a href="${whatsappLink('Olá! Gostaria de fazer parte da ONG Esperança.')}"
       class="btn-white">
       Quero participar 💚
    </a>
  </div>
</section>

<section class="contato section" id="contato">
  <div class="container">
    <div class="section-title">
      <span>FALE CONOSCO</span>
      <h2>Entre em contato</h2>

      <p>
        Quer ajudar, ser voluntário ou conhecer nossos projetos?
      </p>
    </div>

    <div class="contact-box">

      <div class="contact-info">
        <h3>Vamos juntos transformar vidas!</h3>

        <p>
          Entre em contato conosco e faça parte
          da ONG Esperança.
        </p>

        <div class="contact-item">
          📧 contato@ongesperanca.org
        </div>

        <div class="contact-item">
          📱 WhatsApp
        </div>

        <div class="contact-item">
          📍 São Paulo - SP
        </div>

        <a href="${whatsappLink('Olá! Vim pelo site da ONG Esperança e gostaria de entrar em contato.')}"
           class="btn-primary whatsapp-contact">
          Conversar pelo WhatsApp
        </a>
      </div>

      <form id="contact-form">

        <input
          type="text"
          id="name"
          placeholder="Seu nome"
          required
        >

        <input
          type="email"
          id="email"
          placeholder="Seu e-mail"
          required
        >

        <input
          type="text"
          id="subject"
          placeholder="Assunto"
          required
        >

        <textarea
          id="message"
          placeholder="Escreva sua mensagem..."
          required
        ></textarea>

        <button type="submit" class="btn-primary">
          Enviar pelo WhatsApp
        </button>

      </form>
    </div>
  </div>
</section>

</main>

<footer>
  <div class="container footer">
    <div class="logo">💚 ONG Esperança</div>

    <p>Juntos podemos transformar vidas.</p>

    <div class="footer-links">
      <a href="#inicio">Início</a>
      <a href="#sobre">Sobre</a>
      <a href="#projetos">Projetos</a>
      <a href="#doacoes">Doações</a>
    </div>

    <p class="copyright">
      © 2026 ONG Esperança. Todos os direitos reservados.
    </p>
  </div>
</footer>

<a
  class="floating-whatsapp"
  href="${whatsappLink('Olá! Vim pelo site da ONG Esperança e gostaria de conversar.')}"
  target="_blank"
  aria-label="Falar com a ONG pelo WhatsApp"
>
  💬
</a>
`

// FORMULÁRIO PARA WHATSAPP

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault()

  const name = document.querySelector('#name').value
  const email = document.querySelector('#email').value
  const subject = document.querySelector('#subject').value
  const message = document.querySelector('#message').value

  const text = `
Olá! Vim pelo site da ONG Esperança.

Nome: ${name}
E-mail: ${email}
Assunto: ${subject}

Mensagem:
${message}
  `

  window.open(whatsappLink(text), '_blank')
})

// COPIAR PIX

document.querySelector('#copy-pix').addEventListener('click', async () => {
  const pix = document.querySelector('#pix-key').textContent.trim()

  if (pix === 'INSIRA A CHAVE PIX AQUI') {
    alert('A chave PIX ainda precisa ser cadastrada no site.')
    return
  }

  try {
    await navigator.clipboard.writeText(pix)
    alert('Chave PIX copiada! 💚')
  } catch {
    alert('Não foi possível copiar automaticamente.')
  }
})// STATUS DA API
async function verificarAPI() {
  const elemento = document.querySelector('#api-status')

  if (!elemento) return

  try {
    const resposta = await fetch('/api/health')
    const dados = await resposta.json()

    elemento.innerHTML = `
      <strong>Status da API:</strong> ${dados.status}
      <br>
      <strong>Mensagem:</strong> ${dados.message}
      <br>
      <strong>Data e hora:</strong> ${dados.data}
    `
  } catch (erro) {
    elemento.innerHTML = `
      <strong>Status da API:</strong> Offline
    `
  }
}

verificarAPI()