(function () {
  var root = document.documentElement;

  // 1) Lembrar o tema escolhido (claro ou escuro)
  try {
    var salvo = localStorage.getItem('tema');
    if (salvo) {
      root.setAttribute('data-theme', salvo);
    }
  } catch (e) {}

  // 2) Botão que troca o tema
  var botao = document.getElementById('toggle');
  var giro = 0;

  botao.addEventListener('click', function () {
    var temaAtual = root.getAttribute('data-theme');
    var estaEscuro =
      temaAtual === 'dark' ||
      (!temaAtual && matchMedia('(prefers-color-scheme: dark)').matches);

    var novoTema = estaEscuro ? 'light' : 'dark';
    root.setAttribute('data-theme', novoTema);

    try {
      localStorage.setItem('tema', novoTema);
    } catch (e) {}

    // Faz o botão girar
    giro += 180;
    botao.style.transform = 'rotate(' + giro + 'deg)';
  });

  // Se a pessoa pediu menos movimento, para por aqui
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // 3) Elementos aparecem em sequência
  var elementos = document.querySelectorAll('.left > *, .right > div');

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('in');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.1 });

  elementos.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.setProperty('--d', (i * 110) + 'ms');
    observador.observe(el);
  });

  // 4) Cargo sendo digitado letra por letra
  var cargo = document.querySelector('.role');
  var texto = cargo.textContent;
  var posicao = 0;

  cargo.textContent = '';
  cargo.classList.add('typing');

  setTimeout(function digitar() {
    posicao++;
    cargo.textContent = texto.slice(0, posicao);

    if (posicao < texto.length) {
      setTimeout(digitar, 55);
    } else {
      // Tira o cursor depois de terminar
      setTimeout(function () {
        cargo.classList.remove('typing');
      }, 1800);
    }
  }, 700);
})();