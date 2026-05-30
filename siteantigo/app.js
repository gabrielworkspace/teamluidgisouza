/**
 * TEAM LUIDGI SOUZA - REFORMULATED INTERACTIVE JS LAYER
 * Includes sticky header, drawer, smooth accordions, scroll reveal,
 * and the advanced 3-step Training Simulator conversion widget.
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. MOBILE DRAWER NAVIGATION (TOUCH SAFE)
    // ==========================================================================
    const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
    const drawerClose = document.querySelector(".drawer-close");
    const mobileDrawer = document.querySelector(".mobile-drawer");
    const drawerLinks = document.querySelectorAll(".drawer-link, .btn-drawer-cta");

    const openDrawer = () => {
        mobileDrawer.classList.add("open");
        document.body.style.overflow = "hidden";
    };

    const closeDrawer = () => {
        mobileDrawer.classList.remove("open");
        document.body.style.overflow = "auto";
    };

    if (mobileMenuToggle) mobileMenuToggle.addEventListener("click", openDrawer);
    if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
    
    drawerLinks.forEach(link => {
        link.addEventListener("click", closeDrawer);
    });


    // ==========================================================================
    // 2. STICKY NAVBAR TRANSFORMATION
    // ==========================================================================
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });


    // ==========================================================================
    // 3. SMOOTH ACCORDION FOR FAQ (DYNAMIC MAX HEIGHT)
    // ==========================================================================
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const trigger = item.querySelector(".faq-trigger");
        const answer = item.querySelector(".faq-answer");

        trigger.addEventListener("click", () => {
            const isActive = item.classList.contains("active");
            
            // Close all other items first
            faqItems.forEach(otherItem => {
                otherItem.classList.remove("active");
                otherItem.querySelector(".faq-answer").style.maxHeight = null;
            });

            // Toggle clicked item
            if (!isActive) {
                item.classList.add("active");
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });


    // ==========================================================================
    // 4. INTERACTIVE 3-STEP TRAINING SIMULATOR WIDGET (CONVERSION DRILL)
    // ==========================================================================
    // Selected states
    let userGoal = "masculino_hipertrofia";
    let userExperience = "iniciante";
    let userLocation = "academia";

    // Select options logic
    const setupStepButtons = (selector) => {
        const buttons = document.querySelectorAll(selector);
        buttons.forEach(btn => {
            btn.addEventListener("click", () => {
                // Find parent container to scope sibling toggle
                const parent = btn.parentElement;
                const siblings = parent.querySelectorAll(".sim-opt-btn");
                siblings.forEach(sib => sib.classList.remove("active"));
                
                // Active clicked
                btn.classList.add("active");
                
                // Save variable values
                const name = btn.dataset.name;
                const val = btn.dataset.value;
                
                if (name === "goal") userGoal = val;
                if (name === "experience") userExperience = val;
                if (name === "location") userLocation = val;
            });
        });
    };

    setupStepButtons(".sim-step[data-step='1'] .sim-opt-btn");
    setupStepButtons(".sim-step[data-step='2'] .sim-opt-btn");
    setupStepButtons(".sim-step[data-step='3'] .sim-opt-btn");

    // Output DOM elements
    const btnGenerate = document.getElementById("btn-generate-preview");
    const outputCard = document.getElementById("sim-output-card");
    const outTitle = document.getElementById("out-title");
    const outDesc = document.getElementById("out-desc");
    const outDivision = document.getElementById("out-stat-division");
    const outFrequency = document.getElementById("out-stat-frequency");
    const outFocus = document.getElementById("out-focus");
    const outPlanBadge = document.getElementById("out-plan-badge");
    const outPlanName = document.getElementById("out-plan-name");
    const outPlanPrice = document.getElementById("out-plan-price");
    const btnWhatsappSimulator = document.getElementById("btn-whatsapp-simulator");

    // Luidgi's real phone number integration (replace as needed)
    const WHATSAPP_NUMBER = "5511999999999"; 

    // Biomechanical Simulator Logic
    const runBiomechanicalSimulation = () => {
        let title = "";
        let desc = "";
        let division = "";
        let frequency = "";
        let focus = "";
        let planBadge = "RECOMENDADO";
        let planName = "Plano Trimestral";
        let planPrice = "R$ 99/mês";
        
        let goalText = "";
        let expText = "";
        let locText = "";

        // Formulate output based on combination matrices
        
        // 1. Home / Calisthenics Override (regardless of gender/experience, home requires special routines)
        if (userLocation === "casa") {
            locText = "Em Casa / Parque";
            division = "Fullbody Core";
            frequency = "3x a 4x por semana";
            focus = "Tensão sob Tempo Estendido";
            planName = "Plano Trimestral";
            planPrice = "R$ 99/mês";
            
            if (userGoal === "masculino_hipertrofia") {
                goalText = "Hipertrofia Corporal";
                title = "Protocolo Calistenia Masculino & Hipertrofia";
                desc = "Como você irá treinar em casa, o treino focará em exercícios multiarticulares de alta demanda (como flexões inclinadas, barras fixas se tiver acesso, e agachamento búlgaro). Utilizaremos técnicas de cadência controlada e holds isométricos para maximizar a quebra de fibras sem pesos externos.";
            } else if (userGoal === "feminino_definicao") {
                goalText = "Tonificação Inferior";
                title = "Protocolo Home-Workout Glúteos & Definição";
                desc = "Treinamento em casa com foco extremo em membros inferiores e core. Utilizaremos divisões de estímulos que recrutam glúteos e quadríceps através de exercícios unilaterais intensos (como agachamento sumô com pausa, elevação pélvica unilateral com contração de pico e pranchas dinâmicas).";
            } else {
                goalText = "Emagrecimento Estético";
                title = "Protocolo Home-Burn Emagrecimento Estético";
                desc = "Circuito metabólico inteligente utilizando calistenia de alta densidade. O treino será estruturado em blocos de esforço alternando membros superiores, inferiores e estímulos cardiovasculares contínuos para manter sua taxa metabólica elevada por até 36 horas pós-treino.";
            }
        }
        // 2. Academia Matrix
        else {
            locText = "Na Academia";
            if (userGoal === "masculino_hipertrofia") {
                goalText = "Hipertrofia & Massa";
                if (userExperience === "iniciante") {
                    expText = "Iniciante";
                    title = "Adaptação Anatômica & Aprendizado Motor";
                    desc = "Iniciaremos com um bloco de adaptação neuromuscular e aprendizado motor dos grandes levantamentos (supino, agachamento livre e puxadas). O volume é moderado para condicionar tendões e articulações, prevenindo lesões precoces no início da sua jornada.";
                    division = "AB Superior / Inferior";
                    frequency = "4x por semana";
                    focus = "Foco Técnico & Tendíneo";
                    planName = "Plano Trimestral";
                    planPrice = "R$ 99/mês";
                } else if (userExperience === "intermediario") {
                    expText = "Intermediário";
                    title = "Progressão de Sobrecarga e Volume Controlado";
                    desc = "Você já treina mas está estagnado. Aplicaremos uma periodização com foco em sobrecarga progressiva linear e ganho de força mecânica. Divisão otimizada para dar descanso de 48h a 72h por grupo muscular, estimulando síntese proteica máxima.";
                    division = "Push / Pull / Legs (PPL)";
                    frequency = "5x por semana";
                    focus = "Sobrecarga Sistemática";
                    planName = "Plano Trimestral";
                    planPrice = "R$ 99/mês";
                } else {
                    expText = "Avançado";
                    title = "Periodização Ondulatória & Quebra de Platôs";
                    desc = "Para o seu nível avançado, entraremos com um macrociclo alternando força máxima e choque metabólico. Focaremos na biomecânica das alavancas para corrigir assimetrias de peitoral e ombros. Métodos avançados como rest-pause e clusters serão implementados.";
                    division = "PHAT / ABCD Dividido";
                    frequency = "5x a 6x por semana";
                    focus = "Densidade Limiar & Força";
                    planName = "Plano Semestral";
                    planPrice = "R$ 85/mês";
                    planBadge = "MELHOR ESCOLHA";
                }
            } else if (userGoal === "feminino_definicao") {
                goalText = "Pernas & Glúteos";
                if (userExperience === "iniciante") {
                    expText = "Iniciante";
                    title = "Feminino Tonificação: Ativação Neuromuscular";
                    desc = "O foco é restabelecer a ativação correta do glúteo máximo e médio, corrigindo o encurtamento comum de quadril. Exercícios com vetor horizontal e vertical organizados para fortalecer a coxa e joelhos, criando uma base sólida livre de lesões.";
                    division = "AB Superior / Inferior";
                    frequency = "4x por semana";
                    focus = "Mecânica e Ativação";
                    planName = "Plano Trimestral";
                    planPrice = "R$ 99/mês";
                } else if (userExperience === "intermediario") {
                    expText = "Intermediário";
                    title = "Recomposição Corporal & Densidade Inferior";
                    desc = "Divisão estratégica focada em alta densidade para membros inferiores (2x a 3x por semana), garantindo recuperação completa para as coxas e glúteos. Técnicas de pico de contração e drop-sets em isoladores para desenhar o músculo rapidamente.";
                    division = "Lower / Upper / Lower";
                    frequency = "5x por semana";
                    focus = "Hipertrofia de Glúteos";
                    planName = "Plano Trimestral";
                    planPrice = "R$ 99/mês";
                } else {
                    expText = "Avançado";
                    title = "Feminino Elite: Micro-Periodização Estética";
                    desc = "Protocolo de alta intensidade focado em esculpir o corpo. Utilizaremos periodização ondulatória diária, métodos de exaustão concêntrica extrema e ativação pré-estiramento nos glúteos. Perfeito para eliminar gorduras localizadas com massa densa.";
                    division = "ABCD (Foco Inferiores)";
                    frequency = "5x a 6x por semana";
                    focus = "Periodização Ondulatória";
                    planName = "Plano Semestral";
                    planPrice = "R$ 85/mês";
                    planBadge = "MELHOR ESCOLHA";
                }
            } else {
                goalText = "Emagrecimento Estético";
                expText = userExperience === "iniciante" ? "Iniciante" : userExperience === "intermediario" ? "Intermediário" : "Avançado";
                title = "Protocolo Metabólico Strength & Burn";
                desc = "Estratégia voltada para emagrecimento sem flacidez. Estruturamos treinos de força intensos (para sinalizar ao cérebro que preserve a massa muscular) associados a circuitos funcionais de alta taxa de esforço e treinos aeróbicos calculados individualmente.";
                division = "Fullbody / Superior-Inferior";
                frequency = "4x a 5x por semana";
                focus = "Déficit Calórico & Tônus";
                planName = "Plano Trimestral";
                planPrice = "R$ 99/mês";
            }
        }

        // Render outputs to UI
        outTitle.textContent = title;
        outDesc.textContent = desc;
        
        const divisionEl = document.getElementById("out-stat-division");
        const frequencyEl = document.getElementById("out-stat-frequency");
        const focusEl = document.getElementById("out-stat-focus");
        
        if (divisionEl) divisionEl.textContent = division;
        if (frequencyEl) frequencyEl.textContent = frequency;
        if (focusEl) focusEl.textContent = focus;
        
        if (outPlanBadge) {
            outPlanBadge.textContent = planBadge;
            if (planBadge === "MELHOR ESCOLHA") {
                outPlanBadge.style.backgroundColor = "#ffffff";
                outPlanBadge.style.color = "#000000";
            } else {
                outPlanBadge.style.backgroundColor = "var(--accent-neon)";
                outPlanBadge.style.color = "var(--text-dark)";
            }
        }
        if (outPlanName) outPlanName.textContent = planName;
        if (outPlanPrice) outPlanPrice.textContent = planPrice;

        // Reveal the Terminal Screen smoothly
        outputCard.classList.remove("hide");
        
        // Scroll slightly to let the user see the result screen
        setTimeout(() => {
            outputCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 100);

        // Update Simulator WhatsApp Trigger Message
        if (btnWhatsappSimulator) {
            const formattedExp = expText ? ` como *${expText}*` : "";
            const simMessage = `Olá Luidgi! Acabei de rodar o Simulador de Treino na sua página.\n\n📊 *MEUS DADOS DE TREINO:*\n🎯 Objetivo: *${goalText}*\n🧠 Experiência: *${expText || "Foco Geral"}*\n🏢 Local: *${locText}*\n⚡ Divisão Sugerida: *${division}*\n\n📦 Gostaria de dar início à consultoria e fechar o *${planName}*. Como começamos?`;
            
            const encodedSimMsg = encodeURIComponent(simMessage);
            btnWhatsappSimulator.setAttribute("href", `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedSimMsg}`);
            btnWhatsappSimulator.setAttribute("target", "_blank");
        }
    };

    if (btnGenerate) {
        btnGenerate.addEventListener("click", runBiomechanicalSimulation);
    }


    // ==========================================================================
    // 5. DYNAMIC CHECKOUT WHATSAPP LINK SYNC FOR PRICING CARDS
    // ==========================================================================
    const updateWhatsAppPricingTriggers = () => {
        const pricingCards = document.querySelectorAll(".price-card");
        
        pricingCards.forEach(card => {
            const planKey = card.dataset.plan;
            let planNameText = "";
            
            if (planKey === "mensal") planNameText = "Mensal";
            if (planKey === "trimestral") planNameText = "Trimestral (Recomendado)";
            if (planKey === "semestral") planNameText = "Semestral";
            
            const triggerBtn = card.querySelector(".whatsapp-trigger");
            if (triggerBtn) {
                // Draft clear, human personalized message
                const priceMessage = `Olá Luidgi! Tenho interesse em entrar para o seu time de alunos.\n\n📦 Gostaria de contratar a Consultoria Online no *Plano ${planNameText}*.\n\nQuais são os próximos passos de avaliação e anamnese?`;
                
                const encodedPriceMsg = encodeURIComponent(priceMessage);
                triggerBtn.setAttribute("href", `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedPriceMsg}`);
                triggerBtn.setAttribute("target", "_blank");
            }
        });
        
        // Dynamic links on general Hero buttons
        const heroBtn = document.querySelector(".btn-hero-primary");
        if (heroBtn) {
            const heroMsg = `Olá Luidgi! Vi a consultoria online do seu time e gostaria de entender como funciona o acompanhamento e análise de execuções via WhatsApp.`;
            heroBtn.setAttribute("href", `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(heroMsg)}`);
            heroBtn.setAttribute("target", "_blank");
        }
        
        const finalCta = document.querySelector(".btn-cta-big");
        if (finalCta) {
            const finalMsg = `Olá Luidgi! Quero dar início à consultoria e garantir minha vaga no time para este mês. Como podemos começar?`;
            finalCta.setAttribute("href", `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMsg)}`);
            finalCta.setAttribute("target", "_blank");
        }
    };

    // Initialize pricing card triggers
    updateWhatsAppPricingTriggers();


    // ==========================================================================
    // 6. GSAP ANIMATIONS (HERO, SCROLL REVEAL & CHAT)
    // ==========================================================================
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // 6.1 Hero Animations
        const heroTl = gsap.timeline();
        heroTl.from(".badge-elite", { y: 20, duration: 0.6, ease: "power3.out", delay: 0.1 })
              .from(".hero-title", { y: 30, duration: 0.8, ease: "power3.out" }, "-=0.4")
              .from(".hero-subtitle", { y: 20, duration: 0.6, ease: "power3.out" }, "-=0.5")
              .from(".hero-ctas .btn", { y: 20, duration: 0.5, stagger: 0.15, ease: "power2.out" }, "-=0.4")
              .from(".hero-photo", { scale: 1.08, duration: 1.2, ease: "power2.out" }, 0)
              .from(".floating-badge", { scale: 0.8, duration: 0.6, stagger: 0.2, ease: "back.out(1.7)" }, "-=0.8");

        // 6.2 Staggered Scroll Reveals
        const staggerSections = [
            { selector: ".problema-card", trigger: ".problema-section" },
            { selector: ".price-card", trigger: ".planos-section" },
            { selector: ".insta-card", trigger: ".resultados-section" },
            { selector: ".faq-item", trigger: ".faq-section" }
        ];

        staggerSections.forEach(sec => {
            gsap.from(sec.selector, {
                scrollTrigger: {
                    trigger: sec.trigger,
                    start: "top 75%",
                },
                y: 40,
                duration: 0.6,
                stagger: 0.15,
                ease: "power2.out"
            });
        });

        gsap.from(".simulator-box", {
            scrollTrigger: { trigger: ".simulador-section", start: "top 75%" },
            scale: 0.95, duration: 0.7, ease: "power2.out"
        });
        gsap.from(".sobre-content", {
            scrollTrigger: { trigger: ".metodo-section", start: "top 75%" },
            x: 30, duration: 0.7, ease: "power2.out"
        });

        // 6.3 Interactive Chat Animation
        gsap.set(".chat-student, .chat-typing, .chat-coach", { opacity: 0, y: 20 });
        gsap.set(".chat-typing", { display: "none" });

        const chatTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".custom-chat-showcase",
                start: "top 80%",
            }
        });

        chatTl.to(".chat-student", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
              .set(".chat-typing", { display: "flex" })
              .to(".chat-typing", { opacity: 1, y: 0, duration: 0.3 })
              .to(".chat-typing", { opacity: 0, y: -10, duration: 0.3, delay: 1.5 })
              .set(".chat-typing", { display: "none" })
              .to(".chat-coach", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
    }


    // ==========================================================================
    // 7. ACTIVE NAVIGATION LINK SPY
    // ==========================================================================
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const activeLinkSpy = () => {
        const currentScrollY = window.pageYOffset;

        sections.forEach(sec => {
            const height = sec.offsetHeight;
            const top = sec.offsetTop - 120;
            const id = sec.getAttribute("id");

            if (currentScrollY > top && currentScrollY <= top + height) {
                navLinks.forEach(lnk => {
                    lnk.classList.remove("active");
                    if (lnk.getAttribute("href") === `#${id}`) {
                        lnk.classList.add("active");
                    }
                });
            }
        });
    };

    window.addEventListener("scroll", activeLinkSpy);
});
