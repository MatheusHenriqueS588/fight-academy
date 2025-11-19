// Aguarda o documento estar completamente carregado
$(document).ready(function() {
    
    // ========== NAVEGAÇÃO SUAVE ==========
    // Botão "Saiba Mais" na seção Hero
    $('#btnSaibaMais').click(function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $('#sobre').offset().top - 70
        }, 1000, 'swing');
    });

    // Navegação suave para todos os links do menu
    $('.navbar-nav a').click(function(e) {
        const href = $(this).attr('href');
        
        if(href.startsWith('#')) {
            e.preventDefault();
            const target = $(href);
            
            if(target.length) {
                $('html, body').animate({
                    scrollTop: target.offset().top - 70
                }, 800, 'swing');
                
                // Fecha o menu mobile após clicar
                $('.navbar-collapse').collapse('hide');
            }
        }
    });

    // ========== NAVBAR TRANSPARENTE/SÓLIDA ==========
    $(window).scroll(function() {
        if($(this).scrollTop() > 50) {
            $('.navbar').css({
                'background': 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
                'box-shadow': '0 2px 20px rgba(0,0,0,0.5)'
            });
        } else {
            $('.navbar').css({
                'background': 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
                'box-shadow': '0 2px 20px rgba(0,0,0,0.3)'
            });
        }
    });

    // ========== TOGGLE DETALHES DOS CARDS ==========
    $('.btn-details').click(function(e) {
        e.preventDefault();
        const cardNumber = $(this).data('card');
        const detailsDiv = $('#details-' + cardNumber);
        const button = $(this);
        
        // Toggle do conteúdo
        detailsDiv.slideToggle(300, function() {
            // Altera o texto do botão
            if(detailsDiv.is(':visible')) {
                button.text('Ocultar Detalhes');
                button.css('background', '#cc0000');
            } else {
                button.text('Ver Detalhes');
                button.css('background', '#ff0000');
            }
        });
    });

    // ========== VALIDAÇÃO DO FORMULÁRIO ==========
    $('#formContato').submit(function(e) {
        e.preventDefault();
        
        // Limpa mensagens de erro anteriores
        $('.error-message').text('');
        $('.form-control').removeClass('is-invalid');
        
        let isValid = true;

        // Validação do Nome
        const nome = $('#nome').val().trim();
        if(nome === '') {
            $('#errorNome').text('Por favor, preencha seu nome completo.');
            $('#nome').addClass('is-invalid');
            isValid = false;
        } else if(nome.length < 3) {
            $('#errorNome').text('Nome deve ter pelo menos 3 caracteres.');
            $('#nome').addClass('is-invalid');
            isValid = false;
        }

        // Validação do Email
        const email = $('#email').val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(email === '') {
            $('#errorEmail').text('Por favor, preencha seu e-mail.');
            $('#email').addClass('is-invalid');
            isValid = false;
        } else if(!emailRegex.test(email)) {
            $('#errorEmail').text('Por favor, insira um e-mail válido.');
            $('#email').addClass('is-invalid');
            isValid = false;
        }

        // Validação do Telefone
        const telefone = $('#telefone').val().trim();
        const telefoneRegex = /^[\d\s\-\(\)]+$/;
        if(telefone === '') {
            $('#errorTelefone').text('Por favor, preencha seu telefone.');
            $('#telefone').addClass('is-invalid');
            isValid = false;
        } else if(telefone.length < 10) {
            $('#errorTelefone').text('Telefone deve ter pelo menos 10 dígitos.');
            $('#telefone').addClass('is-invalid');
            isValid = false;
        } else if(!telefoneRegex.test(telefone)) {
            $('#errorTelefone').text('Formato de telefone inválido.');
            $('#telefone').addClass('is-invalid');
            isValid = false;
        }

        // Validação da Modalidade
        const modalidade = $('#modalidade').val();
        if(modalidade === '') {
            $('#errorModalidade').text('Por favor, escolha uma modalidade.');
            $('#modalidade').addClass('is-invalid');
            isValid = false;
        }

        // Se tudo estiver válido
        if(isValid) {
            // Desabilita o botão para evitar envios duplicados
            $('.btn-submit').prop('disabled', true).text('Enviando...');
            
            // Simula envio (em produção, aqui seria uma chamada AJAX)
            setTimeout(function() {
                // Exibe mensagem de sucesso
                alert('✅ Inscrição enviada com sucesso!\n\nOlá ' + nome + '!\n\nEntraremos em contato em breve através do e-mail: ' + email);
                
                // Limpa o formulário
                $('#formContato')[0].reset();
                
                // Reabilita o botão
                $('.btn-submit').prop('disabled', false).text('Enviar Inscrição');
                
                // Rola suavemente para o topo
                $('html, body').animate({
                    scrollTop: 0
                }, 800);
            }, 1500);
        } else {
            // Rola até o primeiro campo com erro
            const firstError = $('.is-invalid').first();
            if(firstError.length) {
                $('html, body').animate({
                    scrollTop: firstError.offset().top - 100
                }, 500);
            }
        }
    });

    // ========== REMOVE CLASSE DE ERRO AO DIGITAR ==========
    $('.form-control').on('input', function() {
        $(this).removeClass('is-invalid');
        const fieldId = $(this).attr('id');
        $('#error' + fieldId.charAt(0).toUpperCase() + fieldId.slice(1)).text('');
    });

    // ========== EFEITO DE FADE IN NOS ELEMENTOS ==========
    $(window).scroll(function() {
        $('.feature-box, .card').each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();

            if(elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('fade-in');
            }
        });
    });

    // ========== ANIMAÇÃO DO CARROSSEL DE DEPOIMENTOS ==========
    // Configura intervalo automático mais lento
    $('#carouselDepoimentos').carousel({
        interval: 5000,
        pause: 'hover'
    });

    // ========== MÁSCARA PARA TELEFONE ==========
    $('#telefone').on('input', function() {
        let value = $(this).val().replace(/\D/g, '');
        
        if(value.length <= 10) {
            value = value.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
        } else {
            value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
        }
        
        $(this).val(value);
    });

    // ========== TOOLTIP PARA LINKS DE REDES SOCIAIS ==========
    $('.social-icons a').hover(
        function() {
            $(this).css('transform', 'translateY(-5px) rotate(360deg)');
        },
        function() {
            $(this).css('transform', 'translateY(0) rotate(0deg)');
        }
    );

    // ========== ANIMAÇÃO DE ENTRADA INICIAL ==========
    setTimeout(function() {
        $('.hero-content').css('opacity', '1');
    }, 100);

    // ========== LOG PARA DEBUGGING (PODE SER REMOVIDO EM PRODUÇÃO) ==========
    console.log('🥊 Fight Academy - Landing Page carregada com sucesso!');
    console.log('📱 jQuery versão:', $.fn.jquery);
    
    // ========== PREVENÇÃO DE ENVIO ACIDENTAL ==========
    $(window).on('beforeunload', function() {
        const formPreenchido = $('#nome').val() || $('#email').val() || $('#telefone').val();
        
        if(formPreenchido) {
            return 'Você tem dados não salvos no formulário. Tem certeza que deseja sair?';
        }
    });

    // Remove o aviso após envio bem-sucedido
    $('#formContato').on('submit', function() {
        $(window).off('beforeunload');
    });

    // ========== ANIMAÇÃO DOS ÍCONES DE FEATURES ==========
    $('.feature-icon').hover(
        function() {
            $(this).css('transform', 'scale(1.2) rotate(10deg)');
        },
        function() {
            $(this).css('transform', 'scale(1) rotate(0deg)');
        }
    );

    // ========== CONTADOR DE CARACTERES PARA MENSAGEM (OPCIONAL) ==========
    const maxCaracteres = 500;
    $('#mensagem').on('input', function() {
        const caracteresRestantes = maxCaracteres - $(this).val().length;
        
        if(!$('#contador-mensagem').length) {
            $(this).after('<small id="contador-mensagem" style="color: rgba(255,255,255,0.6); display: block; margin-top: 5px;"></small>');
        }
        
        if(caracteresRestantes < 0) {
            $(this).val($(this).val().substring(0, maxCaracteres));
            $('#contador-mensagem').text('Limite de caracteres atingido!').css('color', '#ff6b6b');
        } else {
            $('#contador-mensagem').text(caracteresRestantes + ' caracteres restantes').css('color', 'rgba(255,255,255,0.6)');
        }
    });

    // ========== HIGHLIGHT DO MENU ATIVO ==========
    $(window).scroll(function() {
        const scrollPos = $(window).scrollTop() + 100;
        
        $('.navbar-nav a').each(function() {
            const currLink = $(this);
            const refElement = $(currLink.attr('href'));
            
            if(refElement.length && refElement.position().top <= scrollPos && 
               refElement.position().top + refElement.height() > scrollPos) {
                $('.navbar-nav a').removeClass('active');
                currLink.addClass('active');
            }
        });
    });

});