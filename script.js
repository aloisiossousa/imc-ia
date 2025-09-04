document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('imcForm');
    const resultado = document.getElementById('resultado');
    const imcNumero = document.getElementById('imcNumero');
    const classificacao = document.getElementById('classificacao');
    const infoSaude = document.getElementById('infoSaude');
    const recomendacoes = document.getElementById('recomendacoes');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calcularIMC();
    });

    function calcularIMC() {
        const sexo = document.getElementById('sexo').value;
        const idade = parseInt(document.getElementById('idade').value);
        const peso = parseFloat(document.getElementById('peso').value);
        const altura = parseInt(document.getElementById('altura').value);

        // Validações
        if (!sexo || !idade || !peso || !altura) {
            alert('Por favor, preencha todos os campos!');
            return;
        }

        if (idade < 2 || idade > 120) {
            alert('Por favor, insira uma idade válida entre 2 e 120 anos!');
            return;
        }

        if (peso < 20 || peso > 300) {
            alert('Por favor, insira um peso válido entre 20 e 300 kg!');
            return;
        }

        if (altura < 100 || altura > 250) {
            alert('Por favor, insira uma altura válida entre 100 e 250 cm!');
            return;
        }

        // Converter altura de cm para metros
        const alturaMetros = altura / 100;
        
        // Calcular IMC
        const imc = peso / (alturaMetros * alturaMetros);
        
        // Classificar IMC
        const classificacaoIMC = classificarIMC(imc, idade, sexo);
        
        // Mostrar resultado
        mostrarResultado(imc, classificacaoIMC, sexo, idade);
    }

    function classificarIMC(imc, idade, sexo) {
        // Para crianças e adolescentes (2-17 anos)
        if (idade < 18) {
            return classificarIMCInfantil(imc, idade, sexo);
        }
        
        // Para adultos (18+ anos)
        if (imc < 18.5) {
            return {
                categoria: 'Abaixo do peso',
                classe: 'abaixo-peso',
                risco: 'Baixo peso pode indicar desnutrição ou problemas de saúde'
            };
        } else if (imc < 25) {
            return {
                categoria: 'Peso normal',
                classe: 'peso-normal',
                risco: 'Peso saudável! Continue mantendo hábitos saudáveis'
            };
        } else if (imc < 30) {
            return {
                categoria: 'Sobrepeso',
                classe: 'sobrepeso',
                risco: 'Sobrepeso pode aumentar o risco de doenças cardiovasculares'
            };
        } else if (imc < 35) {
            return {
                categoria: 'Obesidade Grau I',
                classe: 'obesidade-1',
                risco: 'Obesidade moderada requer atenção médica e mudanças no estilo de vida'
            };
        } else if (imc < 40) {
            return {
                categoria: 'Obesidade Grau II',
                classe: 'obesidade-2',
                risco: 'Obesidade severa com alto risco de complicações de saúde'
            };
        } else {
            return {
                categoria: 'Obesidade Grau III',
                classe: 'obesidade-3',
                risco: 'Obesidade mórbida com risco muito alto de complicações'
            };
        }
    }

    function classificarIMCInfantil(imc, idade, sexo) {
        // Tabelas de referência simplificadas para crianças
        // Em uma aplicação real, seria necessário usar tabelas específicas da OMS
        
        if (imc < 18.5) {
            return {
                categoria: 'Abaixo do peso para a idade',
                classe: 'abaixo-peso',
                risco: 'Baixo peso pode afetar o crescimento e desenvolvimento'
            };
        } else if (imc < 25) {
            return {
                categoria: 'Peso adequado para a idade',
                classe: 'peso-normal',
                risco: 'Peso saudável! Continue com alimentação balanceada e exercícios'
            };
        } else if (imc < 30) {
            return {
                categoria: 'Sobrepeso para a idade',
                classe: 'sobrepeso',
                risco: 'Sobrepeso na infância pode persistir na vida adulta'
            };
        } else {
            return {
                categoria: 'Obesidade para a idade',
                classe: 'obesidade-1',
                risco: 'Obesidade infantil requer acompanhamento pediátrico'
            };
        }
    }

    function mostrarResultado(imc, classificacaoIMC, sexo, idade) {
        // Atualizar valores
        imcNumero.textContent = imc.toFixed(1);
        classificacao.textContent = classificacaoIMC.categoria;
        classificacao.className = `classification-text ${classificacaoIMC.classe}`;
        
        // Informações específicas por sexo
        let infoSaudeTexto = classificacaoIMC.risco;
        
        if (idade >= 18) {
            if (sexo === 'feminino') {
                infoSaudeTexto += '. Para mulheres, é importante considerar que naturalmente têm mais gordura corporal e menor massa muscular que os homens.';
            } else {
                infoSaudeTexto += '. Para homens, é importante considerar que naturalmente têm mais massa muscular e menos gordura corporal que as mulheres.';
            }
        }
        
        infoSaude.textContent = infoSaudeTexto;
        
        // Recomendações personalizadas
        const recomendacoesList = gerarRecomendacoes(classificacaoIMC, sexo, idade);
        recomendacoes.innerHTML = '';
        
        recomendacoesList.forEach(recomendacao => {
            const li = document.createElement('li');
            li.textContent = recomendacao;
            recomendacoes.appendChild(li);
        });
        
        // Mostrar resultado
        resultado.classList.remove('hidden');
        
        // Scroll suave para o resultado
        resultado.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function gerarRecomendacoes(classificacaoIMC, sexo, idade) {
        const recomendacoes = [];
        
        // Recomendações baseadas na classificação
        switch (classificacaoIMC.classe) {
            case 'abaixo-peso':
                recomendacoes.push('Consulte um nutricionista para um plano alimentar adequado');
                recomendacoes.push('Inclua exercícios de força para ganhar massa muscular');
                recomendacoes.push('Mantenha refeições regulares e nutritivas');
                break;
                
            case 'peso-normal':
                recomendacoes.push('Continue mantendo uma alimentação balanceada');
                recomendacoes.push('Mantenha-se ativo com exercícios regulares');
                recomendacoes.push('Faça check-ups regulares para monitorar sua saúde');
                break;
                
            case 'sobrepeso':
                recomendacoes.push('Reduza o consumo de alimentos processados e açúcares');
                recomendacoes.push('Aumente a atividade física para pelo menos 150 minutos por semana');
                recomendacoes.push('Considere consultar um nutricionista para orientação');
                break;
                
            case 'obesidade-1':
            case 'obesidade-2':
            case 'obesidade-3':
                recomendacoes.push('Consulte um médico para avaliação completa');
                recomendacoes.push('Trabalhe com uma equipe multidisciplinar (médico, nutricionista, educador físico)');
                recomendacoes.push('Estabeleça metas realistas de perda de peso');
                recomendacoes.push('Monitore regularmente seus progressos');
                break;
        }
        
        // Recomendações específicas por sexo
        if (sexo === 'feminino') {
            recomendacoes.push('Para mulheres: considere exercícios que fortaleçam ossos e músculos');
            recomendacoes.push('Mantenha níveis adequados de ferro e cálcio na alimentação');
        } else {
            recomendacoes.push('Para homens: foque em exercícios cardiovasculares e de força');
            recomendacoes.push('Monitore a pressão arterial regularmente');
        }
        
        // Recomendações por idade
        if (idade < 18) {
            recomendacoes.push('Para crianças/adolescentes: envolva a família no processo de mudança');
            recomendacoes.push('Consulte um pediatra para orientações específicas da idade');
        } else if (idade > 65) {
            recomendacoes.push('Para idosos: adapte os exercícios às suas capacidades');
            recomendacoes.push('Mantenha-se socialmente ativo e mentalmente estimulado');
        }
        
        // Recomendações gerais de saúde
        recomendacoes.push('Mantenha-se hidratado bebendo água regularmente');
        recomendacoes.push('Priorize o sono de qualidade (7-9 horas por noite)');
        recomendacoes.push('Gerencie o estresse através de técnicas de relaxamento');
        
        return recomendacoes;
    }

    // Adicionar validação em tempo real
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.checkValidity()) {
                this.style.borderColor = '#e2e8f0';
            } else {
                this.style.borderColor = '#e53e3e';
            }
        });
    });

    // Adicionar animações suaves
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    document.querySelectorAll('.calculator-card, .info-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});
