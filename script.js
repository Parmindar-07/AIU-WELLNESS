document.addEventListener("DOMContentLoaded", function () {
    console.log("AIU Wellness & Consultation JavaScript loaded successfully.");

    /* =========================================================
       0. CENTRAL CONFIG — single source for contacts & links
       ========================================================= */
    const CONTACT = {
        formUrl: "https://forms.gle/1Qxc1JVt3WF1gSnq8",
        whatsappUrl: "https://wa.me/919910808108",
        whatsappLabel: "+91 9910808108",
        email: "aiuwellness.sadhana@gmail.com",
        instagramUrl: "https://www.instagram.com/shristi_shrivastava15?evlk=MWg0MWhlMDF6cDB4NQ==",
        instagramLabel: "@shristi_shrivastava15",
        youtubeUrl: "https://youtube.com/@shristishrrivvastava?si=o4r0yiDQs1L4wzYO",
        youtubeLabel: "@shristishrrivvastava"
    };

    const PRICING_PASSCODE = "2580";
    let isPricingUnlocked = false;
    try {
        isPricingUnlocked = sessionStorage.getItem("aiuPricingUnlocked") === "1";
    } catch (e) {}

    function gmailComposeUrl(subject, body, to) {
        const params = new URLSearchParams({
            view: "cm",
            fs: "1"
        });
        if (to) params.set("to", to);
        if (subject) params.set("su", subject);
        if (body) params.set("body", body);
        return "https://mail.google.com/mail/?" + params.toString();
    }

    /* =========================================================
       1. OFFERINGS DATA — single source for cards + modal
       ========================================================= */
    const offerings = [
        {
            key: "compassion",
            icon: "🌿",
            number: "01",
            title: "Build Compassion",
            subtitle: "for Self & Others",
            modalTitle: "Build Compassion for Self & Others",
            intro: "A gentle space to soften judgments, build empathy, and strengthen your relationship with yourself and others.",
            price: "₹999",
            supports: ["Building self-compassion", "Understanding emotional reactions", "Releasing excessive judgment", "Developing empathy and emotional awareness"],
            note: "Best for people who want to work on gentleness, empathy, and their inner dialogue."
        },
        {
            key: "forgiveness",
            icon: "🕊",
            number: "02",
            title: "Forgive from the Heart",
            subtitle: "Not Just Words",
            modalTitle: "Forgive from the Heart - Not Just Words",
            intro: "Explore resentment, hurt, disappointment, and unresolved emotions through awareness and guided reflective practices.",
            price: "₹999",
            supports: ["Exploring unresolved hurt", "Releasing emotional baggage", "Practising forgiveness without forcing it", "Creating greater inner peace"],
            note: "This session does not ask you to ignore pain. It creates space to understand it and release it gently."
        },
        {
            key: "aura",
            icon: "🌿",
            number: "07",
            title: "Aura Cleansing & Energy Reset",
            subtitle: "",
            modalTitle: "Aura Cleansing & Energy Reset",
            intro: "A grounding session to release heaviness and create space through energetic awareness and intention.",
            price: "₹999",
            supports: ["Grounding and centring", "Gentle energy-reset practices", "Creating space for emotional and energetic release", "Intentional self-connection"],
            note: "A simple reset when you feel emotionally heavy, scattered, or energetically drained."
        },
        {
            key: "awareness",
            icon: "✨",
            number: "03",
            title: "Power of Awareness",
            subtitle: "",
            modalTitle: "Power of Awareness",
            intro: "Learn to observe patterns, thoughts, and emotions with more clarity and presence.",
            price: "₹1,111",
            supports: ["Recognising recurring patterns", "Understanding thoughts and emotions", "Responding instead of reacting", "Creating greater clarity and presence"],
            note: "Useful when you feel stuck in old patterns and want to understand what is happening inside you."
        },
        {
            key: "tarot",
            icon: "🃏",
            number: "06",
            title: "Angel Card + Tarot Guidance",
            subtitle: "Per session",
            modalTitle: "Angel Card + Tarot Guidance",
            intro: "Intuitive guidance for career, relationships, growth, current challenges, and spiritual questions.",
            price: "₹1,499",
            supports: ["Career and life direction", "Relationships", "Personal growth", "Current challenges or decisions", "Spiritual questions and self-reflection"],
            note: "Tarot and angel guidance are used as reflective tools, not as fixed predictions."
        },
        {
            key: "thought-loop",
            icon: "🌀",
            number: "04",
            title: "Break the Thought Loop",
            subtitle: "",
            modalTitle: "Break the Thought Loop",
            intro: "A reflection-based session for repeated thoughts, emotional triggers, and internal cycles.",
            price: "₹2,999",
            supports: ["Identifying repetitive thought patterns", "Understanding emotional triggers", "Breaking mental and emotional cycles", "Returning to greater clarity and presence"],
            note: "Helpful if your mind keeps returning to the same fears, scenarios, or emotional loops."
        },
        {
            key: "divine",
            icon: "🔆",
            number: "05",
            title: "Reconnect with the Divine",
            subtitle: "",
            modalTitle: "Reconnect with the Divine",
            intro: "A gentle spiritual space to strengthen inner trust, intuition, prayer, peace, and presence.",
            price: "₹2,999",
            supports: ["Strengthening spiritual connection", "Developing inner trust", "Exploring intuition", "Creating moments of prayer, peace, and presence"],
            note: "For people who want to rebuild a sense of spiritual closeness and faith."
        },
        {
            key: "inner-child",
            icon: "🌸",
            number: "08",
            title: "Inner Child Healing",
            subtitle: "",
            modalTitle: "Inner Child Healing",
            intro: "A compassionate space to explore childhood patterns, self-worth, emotional triggers, and authentic self.",
            price: "₹4,999",
            supports: ["Understanding emotional triggers", "Exploring childhood patterns", "Building self-worth and self-compassion", "Reconnecting with your authentic self"],
            note: "A deeper session for roots, patterns, and the parts of you that still need care."
        }
    ];

    const consultations = [
        {
            key: "consult-clarity",
            icon: "🕯️",
            number: "01",
            title: "Clarity Call",
            subtitle: "",
            modalTitle: "Clarity Call",
            intro: "A short, focused conversation to name what is really bothering you and leave with one clear next step.",
            price: "₹499",
            duration: "30 minutes",
            supports: [
                "Gaining clarity on one specific concern or decision",
                "Understanding which AIU offering may suit you",
                "Calming overwhelm and finding your first small step"
            ],
            note: "Ideal if you are new to AIU Wellness & Consultation or unsure where to begin."
        },
        {
            key: "consult-emotional-release",
            icon: "💧",
            number: "02",
            title: "Emotional Release & Inner Child Session",
            subtitle: "",
            modalTitle: "Emotional Release & Inner Child Session",
            intro: "A gentle space to feel, release and soften old emotional weight, with guided inner child reflection.",
            price: "₹1,499",
            duration: "60 minutes",
            supports: [
                "Releasing stored emotions such as sadness, anger or guilt",
                "Reconnecting with the younger self who still needs care",
                "Breathwork and grounding to settle your system",
                "A simple practice to carry into your week"
            ],
            note: "This session is intended for reflective and wellness support."
        },
        {
            key: "consult-dharma",
            icon: "🧭",
            number: "03",
            title: "Dharma & Life Direction Consultation",
            subtitle: "",
            modalTitle: "Dharma & Life Direction Consultation",
            intro: "For moments of career confusion, burnout or a quiet feeling that your life is out of alignment with who you are.",
            price: "₹2,499",
            duration: "60 minutes",
            supports: [
                "Exploring your values, strengths and what truly drains you",
                "Making peace with a major change or crossroads",
                "Building courage and a realistic first-step plan",
                "Aligning work and life with your deeper purpose"
            ],
            note: "Best suited for career shifts, new beginnings and decisions that feel heavy."
        },
        {
            key: "consult-relationships",
            icon: "🤍",
            number: "04",
            title: "Relationships & Self-Worth Deep Dive",
            subtitle: "",
            modalTitle: "Relationships & Self-Worth Deep Dive",
            intro: "An extended session to understand your patterns in love, family and friendship, and to rebuild your sense of worth from within.",
            price: "₹3,499",
            duration: "90 minutes",
            supports: [
                "Recognising repeating relationship patterns and triggers",
                "Working with limiting beliefs around love and deserving",
                "Forgiveness, compassion and healthy boundaries",
                "Opening your heart to the connection you desire"
            ],
            note: "Includes a written summary of key insights and practices after the session."
        },
        {
            key: "consult-clarity-intensive",
            icon: "🌱",
            number: "05",
            title: "Return to Clarity Intensive",
            subtitle: "",
            modalTitle: "Return to Clarity Intensive",
            intro: "A focused mini-journey for those who want deeper support than a single session, without committing to the full 8-week Return to Self journey.",
            price: "₹5,999",
            duration: "3 sessions of 60 minutes + WhatsApp support for 2 weeks",
            supports: [
                "Moving from confusion to a clear, steady direction",
                "Emotional release, mindset work and personalised practices",
                "Check-ins and voice-note support between sessions",
                "A closing session to integrate what you have learned"
            ],
            note: "Sessions are held within 2 to 3 weeks and can be upgraded into Return to Self."
        }
    ];

    const corporateOfferings = [
        {
            key: "corp-destress",
            icon: "🌬️",
            number: "01",
            title: "Destress at Work",
            subtitle: "",
            modalTitle: "Destress at Work",
            intro: "A relaxing, practical workshop to help your team release stress, reset the nervous system and return to work with energy.",
            price: "₹3,999",
            duration: "1 hour",
            isQuote: true,
            supports: [
                "Understanding how stress shows up in the body and mind",
                "Guided breathwork, grounding and short desk-friendly resets",
                "Simple tools employees can use during a busy day"
            ],
            note: "Suitable for teams of any size."
        },
        {
            key: "corp-time",
            icon: "⏳",
            number: "02",
            title: "Time Optimisation & Priority Mastery",
            subtitle: "",
            modalTitle: "Time Optimisation & Priority Mastery",
            intro: "A hands-on session to help people stop feeling busy and start feeling effective.",
            price: "₹3,999",
            duration: "1 hour",
            isQuote: true,
            supports: [
                "Identifying time drains, distractions and habits that cost focus",
                "Prioritising with a simple, repeatable framework",
                "Planning a balanced day that protects energy as well as output",
                "Reducing procrastination and decision fatigue"
            ],
            note: "Participants leave with a personal action plan."
        },
        {
            key: "corp-communication",
            icon: "💬",
            number: "03",
            title: "Mindful Communication & Emotional Intelligence",
            subtitle: "",
            modalTitle: "Mindful Communication & Emotional Intelligence",
            intro: "Help your team listen better, respond instead of react and handle difficult conversations with maturity.",
            price: "₹3,999",
            duration: "1 hour",
            isQuote: true,
            supports: [
                "Recognising emotional triggers at work",
                "Practising calm, clear and compassionate communication",
                "Building trust and healthier team relationships"
            ],
            note: "Works well for managers, project teams and customer-facing roles."
        },
        {
            key: "corp-burnout",
            icon: "🛡️",
            number: "04",
            title: "Burnout Awareness & Healthy Boundaries",
            subtitle: "",
            modalTitle: "Burnout Awareness & Healthy Boundaries",
            intro: "An honest conversation about overwork, pressure and the importance of rest, designed to protect your people before they run empty.",
            price: "₹3,999",
            duration: "1 hour",
            isQuote: true,
            supports: [
                "Spotting early signs of burnout and emotional exhaustion",
                "Setting boundaries around workload, availability and expectations",
                "Building sustainable routines for rest and recovery",
                "Encouraging a culture where it is safe to speak up"
            ],
            note: "This session is awareness-based and is not a substitute for medical or psychological care."
        },
        {
            key: "corp-custom",
            icon: "🧩",
            number: "05",
            title: "Custom Wellness Series",
            subtitle: "",
            modalTitle: "Custom Wellness Series",
            intro: "A tailored programme that combines the sessions above across a few weeks, shaped around your team's needs and schedule.",
            price: "₹3,999 per hour",
            duration: "4-hour series: ₹15,996",
            isQuote: true,
            supports: [
                "Starting with a short discovery call to understand your culture and challenges",
                "Choosing a mix of destress, time management, communication and boundaries sessions",
                "Building lasting habits through repetition rather than a single event",
                "Flexible online or on-site delivery"
            ],
            note: "Share your team size and goals and we will propose a plan."
        }
    ];

    const sadhanas = [
        {
            key: "sadhana-light",
            icon: "🪔",
            number: "01",
            title: "Light Within Sitting",
            subtitle: "",
            modalTitle: "Light Within Sitting",
            intro: "A single guided sitting to experience your inner light and receive a simple practice to begin with.",
            price: "₹1,111",
            duration: "60 minutes, one-time",
            supportsHeading: "WHAT THIS SADHANA SUPPORTS",
            supports: [
                "Guided meditation to quiet the mind and open the heart",
                "Connecting with divine love and inner stillness",
                "One personalised mantra or affirmation to carry forward"
            ],
            note: "A gentle starting point if you are new to sadhana."
        },
        {
            key: "sadhana-full-moon",
            icon: "🌕",
            number: "02",
            title: "Full Moon Group Sadhana",
            subtitle: "",
            modalTitle: "Full Moon Group Sadhana",
            intro: "A shared evening of meditation, intention-setting and release, held in the energy of the full moon.",
            price: "₹499 per person",
            duration: "90 minutes, group",
            supportsHeading: "WHAT THIS SADHANA SUPPORTS",
            supports: [
                "Letting go of what no longer serves you",
                "Setting clear, heart-led intentions for the month ahead",
                "Feeling held within a supportive circle"
            ],
            note: "Held online. Dates are shared on Instagram and WhatsApp."
        },
        {
            key: "sadhana-manifestation",
            icon: "✨",
            number: "03",
            title: "Manifestation Sadhana",
            subtitle: "(7 Days)",
            modalTitle: "Manifestation Sadhana (7 Days)",
            intro: "A week of daily guided practice to get clear on what you truly wish for and align your thoughts, emotions and actions with it.",
            price: "₹2,999",
            duration: "7 days",
            supportsHeading: "WHAT THIS SADHANA SUPPORTS",
            supports: [
                "Clarifying your deepest wish and the feeling behind it",
                "Daily 15-minute guided practice with a live opening and closing session",
                "Releasing doubt, fear and limiting beliefs around receiving",
                "WhatsApp support throughout the week"
            ],
            note: "Best for a specific intention such as relationships, work, abundance or peace."
        },
        {
            key: "sadhana-divine-love",
            icon: "🪷",
            number: "04",
            title: "Divine Love Sadhana",
            subtitle: "(21 Days)",
            modalTitle: "Divine Love Sadhana (21 Days)",
            intro: "Three weeks of devotion and inner work to heal the heart, build self-love and open to divine love guiding your life.",
            price: "₹5,999",
            duration: "21 days",
            supportsHeading: "WHAT THIS SADHANA SUPPORTS",
            supports: [
                "Daily practice combining meditation, mantra and journaling",
                "Three live guided sessions, one each week",
                "Emotional release and forgiveness as part of the path",
                "Personalised guidance by voice note and WhatsApp"
            ],
            note: "A good fit if you are healing, rebuilding or longing for deeper connection."
        },
        {
            key: "sadhana-ascension",
            icon: "🌟",
            number: "05",
            title: "Ascension Path",
            subtitle: "(40 Days)",
            modalTitle: "Ascension Path (40 Days)",
            intro: "A deep immersion for those ready to commit to their spiritual growth, inner transformation and a steadier connection with their higher self.",
            price: "₹9,999",
            duration: "40 days",
            supportsHeading: "WHAT THIS SADHANA SUPPORTS",
            supports: [
                "A structured 40-day daily practice built around your intention",
                "Weekly 1:1 sessions with personalised adjustments",
                "Integration of manifestation, self-connection and dharma alignment",
                "Ongoing support and a closing ceremony to seal the journey"
            ],
            note: "Requires commitment to daily practice. Discovery call recommended before joining."
        }
    ];

    const returnToSelfPlan = {
        key: "return-to-self",
        categoryLabel: "SIGNATURE JOURNEY",
        sectionId: "return-to-self",
        title: "Return to Self — Inner Healing & Dharma Alignment",
        modalTitle: "Return to Self — Inner Healing & Dharma Alignment",
        duration: "8 Weeks · Personalized Journey",
        intro: "An 8-week personalised journey to understand your patterns, release what no longer serves you, and build a deeper connection with yourself.",
        supports: [
            "1:1 Coaching & Healing Sessions (45–60 minutes each)",
            "WhatsApp reflections, support & check-ins throughout your journey",
            "Voice note support, an additional session & personalised practices"
        ],
        note: "Begins with a 30-minute Discovery Call via Google Meet."
    };

    const offeringMap = {};
    [
        { list: offerings, categoryLabel: "WELLNESS SESSION", sectionId: "offerings" },
        { list: consultations, categoryLabel: "CONSULTATION", sectionId: "consultation" },
        { list: corporateOfferings, categoryLabel: "CORPORATE WELLNESS", sectionId: "corporate-wellness" },
        { list: sadhanas, categoryLabel: "SADHANA FOR WISH FULFILMENT", sectionId: "sadhana" }
    ].forEach(function (group) {
        group.list.forEach(function (o) {
            o.categoryLabel = group.categoryLabel;
            o.sectionId = group.sectionId;
            offeringMap[o.key] = o;
        });
    });

    function getDisplayDuration(o) {
        if (!o.duration) return "";
        if (isPricingUnlocked) return o.duration;
        return o.duration.replace(/:\s*₹[\d,]+/g, "").trim();
    }

    /* =========================================================
       2. RENDER OFFERINGS GRIDS (shared renderer for all categories)
       ========================================================= */
    const shareIconSvg = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>';

    function renderOfferingGrid(containerId, items, options) {
        const grid = document.getElementById(containerId);
        if (!grid) return;
        const buttonLabel = options && options.buttonLabel ? options.buttonLabel : "Book Session";
        grid.innerHTML = items.map(function (o, i) {
            const subtitleHtml = o.subtitle ? ` <small>${o.subtitle}</small>` : "";
            const durationHtml = o.duration
                ? `<div class="offering-duration" data-duration-key="${o.key}">${getDisplayDuration(o)}</div>`
                : "";
            return `
                <article class="offering-card card-in" data-tilt="8" style="--i:${i}">
                    <div class="offering-icon">${o.icon}</div>
                    <span class="offering-number">${o.number}</span>
                    <h3>${o.title}${subtitleHtml}</h3>
                    <p>${o.intro}</p>
                    <div class="offering-meta">
                        <div class="offering-price-slot" data-price-key="${o.key}"></div>
                        ${durationHtml}
                    </div>
                    <div class="offering-card-actions">
                        <button type="button" class="learn-more-button" data-offering="${o.key}">${buttonLabel} <span>→</span></button>
                        <button type="button" class="share-plan-button" data-share-offering="${o.key}" aria-label="Share ${o.title}" title="Share this plan">
                            ${shareIconSvg}
                            <span>Share</span>
                        </button>
                    </div>
                </article>
            `;
        }).join("");
    }

    renderOfferingGrid("offeringsGrid", offerings);
    renderOfferingGrid("consultationGrid", consultations);
    renderOfferingGrid("corporateGrid", corporateOfferings, { buttonLabel: "Request a Quote" });
    renderOfferingGrid("sadhanaGrid", sadhanas);

    /* =========================================================
       3. OFFERING MODAL, SHARE MODAL, UNLOCK MODAL & QUOTE MODAL
       ========================================================= */
    const offeringModal = document.getElementById("offeringModal");
    const modalOverlay = document.getElementById("modalOverlay");
    const modalClose = document.getElementById("modalClose");
    const modalIcon = document.getElementById("modalIcon");
    const modalNumber = document.getElementById("modalNumber");
    const modalTitle = document.getElementById("modalTitle");
    const modalIntro = document.getElementById("modalIntro");
    const modalPrice = document.getElementById("modalPrice");
    const modalPriceLockBtn = document.getElementById("modalPriceLockBtn");
    const modalDuration = document.getElementById("modalDuration");
    const modalSupportsHeading = document.getElementById("modalSupportsHeading");
    const modalSupports = document.getElementById("modalSupports");
    const modalNote = document.getElementById("modalNote");
    const learnMoreButtons = document.querySelectorAll(".learn-more-button");
    const modalBookButton = document.getElementById("modalBookButton");
    const modalQuoteButton = document.getElementById("modalQuoteButton");
    const modalShareButton = document.getElementById("modalShareButton");

    const shareModal = document.getElementById("shareModal");
    const shareModalOverlay = document.getElementById("shareModalOverlay");
    const shareModalClose = document.getElementById("shareModalClose");
    const shareModalCategory = document.getElementById("shareModalCategory");
    const shareModalTitle = document.getElementById("shareModalTitle");
    const shareModalPreview = document.getElementById("shareModalPreview");
    const shareWhatsappLink = document.getElementById("shareWhatsappLink");
    const shareGmailLink = document.getElementById("shareGmailLink");
    const shareCopyBtn = document.getElementById("shareCopyBtn");
    const shareCopyLabel = document.getElementById("shareCopyLabel");
    const shareNativeBtn = document.getElementById("shareNativeBtn");

    const unlockPricingModal = document.getElementById("unlockPricingModal");
    const unlockModalOverlay = document.getElementById("unlockModalOverlay");
    const unlockModalClose = document.getElementById("unlockModalClose");
    const unlockPricingForm = document.getElementById("unlockPricingForm");
    const pricingPasswordInput = document.getElementById("pricingPasswordInput");
    const pricingLockError = document.getElementById("pricingLockError");

    const quoteModal = document.getElementById("quoteModal");
    const quoteModalOverlay = document.getElementById("quoteModalOverlay");
    const quoteModalClose = document.getElementById("quoteModalClose");
    const corporateQuoteForm = document.getElementById("corporateQuoteForm");
    const quoteEmailBtn = document.getElementById("quoteEmailBtn");
    let currentModalOffering = null;
    let currentSharePlan = null;

    function syncBodyScrollLock() {
        const anyOpen = (offeringModal && offeringModal.classList.contains("active")) ||
            (shareModal && shareModal.classList.contains("active")) ||
            (unlockPricingModal && unlockPricingModal.classList.contains("active")) ||
            (quoteModal && quoteModal.classList.contains("active"));
        document.body.style.overflow = anyOpen ? "hidden" : "";
    }

    function syncModalPricing(offering) {
        if (!offering) return;
        if (modalPrice) {
            if (isPricingUnlocked && offering.price) {
                modalPrice.textContent = offering.price;
                modalPrice.hidden = false;
            } else {
                modalPrice.textContent = "";
                modalPrice.hidden = true;
            }
        }
        if (modalPriceLockBtn) {
            modalPriceLockBtn.hidden = isPricingUnlocked || !offering.price;
        }
        const displayDuration = getDisplayDuration(offering);
        if (modalDuration) {
            modalDuration.textContent = displayDuration;
            modalDuration.style.display = displayDuration ? "inline-flex" : "none";
        }
    }

    function syncPricingUI() {
        document.querySelectorAll("[data-price-key]").forEach(function (slot) {
            const o = offeringMap[slot.getAttribute("data-price-key")];
            if (!o) return;
            if (isPricingUnlocked) {
                slot.innerHTML = `<div class="offering-price">${o.price}</div>`;
            } else {
                slot.innerHTML = `<button type="button" class="price-lock-btn js-unlock-pricing" aria-label="Unlock fee for ${o.title}">🔒 Unlock Fee</button>`;
            }
        });
        document.querySelectorAll("[data-duration-key]").forEach(function (el) {
            const o = offeringMap[el.getAttribute("data-duration-key")];
            if (o) el.textContent = getDisplayDuration(o);
        });
        document.querySelectorAll(".inline-price-lock").forEach(function (btn) {
            if (isPricingUnlocked) {
                btn.textContent = btn.getAttribute("data-unlocked-text") || "";
                btn.classList.add("unlocked");
                btn.setAttribute("aria-disabled", "true");
            } else {
                btn.textContent = btn.getAttribute("data-locked-text") || "🔒 Unlock Fee";
                btn.classList.remove("unlocked");
                btn.removeAttribute("aria-disabled");
            }
        });
        if (currentModalOffering && offeringModal && offeringModal.classList.contains("active")) {
            syncModalPricing(currentModalOffering);
        }
    }

    syncPricingUI();

    function closeUnlockModal() {
        if (!unlockPricingModal) return;
        unlockPricingModal.classList.remove("active");
        unlockPricingModal.setAttribute("aria-hidden", "true");
        if (pricingLockError) pricingLockError.hidden = true;
        if (pricingPasswordInput) pricingPasswordInput.value = "";
        syncBodyScrollLock();
    }

    function openUnlockModal() {
        if (!unlockPricingModal || isPricingUnlocked) return;
        if (pricingLockError) pricingLockError.hidden = true;
        if (pricingPasswordInput) pricingPasswordInput.value = "";
        unlockPricingModal.classList.add("active");
        unlockPricingModal.setAttribute("aria-hidden", "false");
        syncBodyScrollLock();
        if (pricingPasswordInput) {
            setTimeout(function () { pricingPasswordInput.focus(); }, 60);
        }
    }

    function closeOfferingModal() {
        if (!offeringModal) return;
        offeringModal.classList.remove("active");
        syncBodyScrollLock();
    }

    function closeShareModal() {
        if (!shareModal) return;
        shareModal.classList.remove("active");
        shareModal.setAttribute("aria-hidden", "true");
        syncBodyScrollLock();
    }

    function closeQuoteModal() {
        if (!quoteModal) return;
        quoteModal.classList.remove("active");
        quoteModal.setAttribute("aria-hidden", "true");
        syncBodyScrollLock();
    }

    function getPlanShareUrl(plan) {
        const base = window.location.href.split("#")[0];
        return base + "#plan=" + encodeURIComponent(plan.key);
    }

    function buildPlanShareText(plan) {
        const lines = [
            "AIU Wellness & Consultation — " + (plan.categoryLabel || "PLAN"),
            "*" + (plan.modalTitle || plan.title) + "*"
        ];
        const duration = getDisplayDuration(plan);
        if (duration) lines.push("Duration: " + duration);
        if (isPricingUnlocked && plan.price) lines.push("Fee: " + plan.price);
        lines.push("", plan.intro);
        if (plan.supports && plan.supports.length) {
            lines.push("", (plan.supportsHeading || "What this supports") + ":");
            plan.supports.forEach(function (item) {
                lines.push("• " + item);
            });
        }
        if (plan.note) lines.push("", "Note: " + plan.note);
        lines.push("", "View plan: " + getPlanShareUrl(plan));
        return lines.join("\n");
    }

    function openShareModal(plan) {
        if (!plan || !shareModal) return;
        currentSharePlan = plan;
        const shareText = buildPlanShareText(plan);
        const shareUrl = getPlanShareUrl(plan);
        const planTitle = plan.modalTitle || plan.title;

        if (shareModalCategory) shareModalCategory.textContent = "SHARE · " + (plan.categoryLabel || "PLAN");
        if (shareModalTitle) shareModalTitle.textContent = planTitle;
        if (shareModalPreview) shareModalPreview.textContent = plan.intro;
        if (shareWhatsappLink) {
            shareWhatsappLink.href = "https://wa.me/?text=" + encodeURIComponent(shareText);
        }
        if (shareGmailLink) {
            shareGmailLink.href = gmailComposeUrl(
                planTitle + " — AIU Wellness & Consultation",
                shareText
            );
        }
        if (shareCopyLabel) shareCopyLabel.textContent = "Copy Plan Details";
        if (shareNativeBtn) {
            shareNativeBtn.hidden = !(typeof navigator.share === "function");
        }
        shareModal.classList.add("active");
        shareModal.setAttribute("aria-hidden", "false");
        syncBodyScrollLock();
    }

    function openQuoteModal(preselectSessionTitle) {
        if (!quoteModal) return;
        if (preselectSessionTitle && corporateQuoteForm) {
            corporateQuoteForm.querySelectorAll('input[name="sessions"]').forEach(function (cb) {
                cb.checked = cb.value === preselectSessionTitle;
            });
        }
        quoteModal.classList.add("active");
        quoteModal.setAttribute("aria-hidden", "false");
        syncBodyScrollLock();
    }

    function openOfferingModal(offering) {
        if (!offeringModal || !offering) return;
        currentModalOffering = offering;
        modalIcon.textContent = offering.icon;
        modalNumber.textContent = offering.number;
        modalTitle.textContent = offering.modalTitle;
        modalIntro.textContent = offering.intro;
        syncModalPricing(offering);
        if (modalSupportsHeading) {
            modalSupportsHeading.textContent = offering.supportsHeading || "WHAT THIS SESSION SUPPORTS";
        }
        modalNote.textContent = offering.note;
        modalSupports.innerHTML = offering.supports.map(function (item) {
            return `<li>${item}</li>`;
        }).join("");
        if (offering.isQuote) {
            if (modalBookButton) modalBookButton.hidden = true;
            if (modalQuoteButton) modalQuoteButton.hidden = false;
        } else {
            if (modalBookButton) {
                modalBookButton.hidden = false;
                modalBookButton.href = CONTACT.formUrl;
            }
            if (modalQuoteButton) modalQuoteButton.hidden = true;
        }
        offeringModal.classList.add("active");
        syncBodyScrollLock();
    }

    learnMoreButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            openOfferingModal(offeringMap[button.getAttribute("data-offering")]);
        });
    });

    document.querySelectorAll(".share-plan-button").forEach(function (button) {
        button.addEventListener("click", function (event) {
            event.stopPropagation();
            openShareModal(offeringMap[button.getAttribute("data-share-offering")]);
        });
    });

    document.querySelectorAll(".js-share-return").forEach(function (button) {
        button.addEventListener("click", function () {
            openShareModal(returnToSelfPlan);
        });
    });

    if (modalShareButton) {
        modalShareButton.addEventListener("click", function () {
            if (!currentModalOffering) return;
            const offering = currentModalOffering;
            closeOfferingModal();
            openShareModal(offering);
        });
    }

    if (shareCopyBtn) {
        shareCopyBtn.addEventListener("click", function () {
            if (!currentSharePlan) return;
            const text = buildPlanShareText(currentSharePlan);
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function () {
                    if (shareCopyLabel) shareCopyLabel.textContent = "Copied ✓";
                    setTimeout(function () {
                        if (shareCopyLabel) shareCopyLabel.textContent = "Copy Plan Details";
                    }, 2000);
                });
            } else {
                const ta = document.createElement("textarea");
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
                if (shareCopyLabel) shareCopyLabel.textContent = "Copied ✓";
            }
        });
    }

    if (shareNativeBtn) {
        shareNativeBtn.addEventListener("click", function () {
            if (!currentSharePlan || typeof navigator.share !== "function") return;
            navigator.share({
                title: (currentSharePlan.modalTitle || currentSharePlan.title) + " — AIU Wellness & Consultation",
                text: buildPlanShareText(currentSharePlan),
                url: getPlanShareUrl(currentSharePlan)
            }).catch(function () {});
        });
    }

    if (modalQuoteButton) {
        modalQuoteButton.addEventListener("click", function () {
            const title = currentModalOffering ? currentModalOffering.title : "";
            closeOfferingModal();
            openQuoteModal(title);
        });
    }

    document.querySelectorAll(".js-open-quote").forEach(function (btn) {
        btn.addEventListener("click", function () {
            openQuoteModal(btn.getAttribute("data-quote-session") || "");
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeOfferingModal);
    if (modalOverlay) modalOverlay.addEventListener("click", closeOfferingModal);
    if (shareModalClose) shareModalClose.addEventListener("click", closeShareModal);
    if (shareModalOverlay) shareModalOverlay.addEventListener("click", closeShareModal);
    if (unlockModalClose) unlockModalClose.addEventListener("click", closeUnlockModal);
    if (unlockModalOverlay) unlockModalOverlay.addEventListener("click", closeUnlockModal);
    if (quoteModalClose) quoteModalClose.addEventListener("click", closeQuoteModal);
    if (quoteModalOverlay) quoteModalOverlay.addEventListener("click", closeQuoteModal);

    document.addEventListener("click", function (event) {
        const trigger = event.target.closest(".js-unlock-pricing");
        if (!trigger || isPricingUnlocked) return;
        event.stopPropagation();
        openUnlockModal();
    });

    if (unlockPricingForm) {
        unlockPricingForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const entered = pricingPasswordInput ? pricingPasswordInput.value.trim() : "";
            if (entered === PRICING_PASSCODE) {
                isPricingUnlocked = true;
                try {
                    sessionStorage.setItem("aiuPricingUnlocked", "1");
                } catch (e) {}
                syncPricingUI();
                closeUnlockModal();
            } else {
                if (pricingLockError) pricingLockError.hidden = false;
                if (pricingPasswordInput) {
                    pricingPasswordInput.value = "";
                    pricingPasswordInput.focus();
                }
            }
        });
    }

    function buildQuoteMessage() {
        if (!corporateQuoteForm) return "";
        const orgRole = document.getElementById("quoteOrgRole").value.trim();
        const teamMode = document.getElementById("quoteTeamMode").value.trim();
        const datesHours = document.getElementById("quoteDatesHours").value.trim();
        const contact = document.getElementById("quoteContact").value.trim();
        const checkedSessions = Array.from(corporateQuoteForm.querySelectorAll('input[name="sessions"]:checked'))
            .map(function (cb) { return cb.value; });
        return [
            "Hello AIU Wellness & Consultation,",
            "I would like to request a Corporate Wellness quote:",
            "",
            "• Organisation & Role: " + orgRole,
            "• Team Size & Mode: " + teamMode,
            "• Sessions of Interest: " + (checkedSessions.length ? checkedSessions.join(", ") : "Open to recommendation"),
            "• Preferred Dates & Total Hours: " + datesHours,
            "• Contact Details: " + contact
        ].join("\n");
    }

    if (corporateQuoteForm) {
        corporateQuoteForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!corporateQuoteForm.reportValidity()) return;
            const text = encodeURIComponent(buildQuoteMessage());
            window.open(CONTACT.whatsappUrl + "?text=" + text, "_blank", "noopener,noreferrer");
            closeQuoteModal();
        });
    }

    if (quoteEmailBtn && corporateQuoteForm) {
        quoteEmailBtn.addEventListener("click", function () {
            if (!corporateQuoteForm.reportValidity()) return;
            const gmailUrl = gmailComposeUrl(
                "Corporate Wellness Quote Request — AIU Wellness & Consultation",
                buildQuoteMessage(),
                CONTACT.email
            );
            window.open(gmailUrl, "_blank", "noopener,noreferrer");
            closeQuoteModal();
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeOfferingModal();
            closeShareModal();
            closeUnlockModal();
            closeQuoteModal();
        }
    });

    // Deep link support for shared plan URLs (#plan=<key>)
    function handleSharedPlanHash() {
        const hash = window.location.hash || "";
        if (!hash.startsWith("#plan=")) return;
        const key = decodeURIComponent(hash.slice(6));
        if (key === "return-to-self") {
            const section = document.getElementById("return-to-self");
            if (section) section.scrollIntoView({ behavior: "smooth" });
            return;
        }
        const plan = offeringMap[key];
        if (plan) {
            const section = document.getElementById(plan.sectionId);
            if (section) section.scrollIntoView({ behavior: "smooth" });
            openOfferingModal(plan);
        }
    }
    handleSharedPlanHash();
    window.addEventListener("hashchange", handleSharedPlanHash);

    /* =========================================================
       4. FEEDBACK GRID
       ========================================================= */
    const feedbackGrid = document.querySelector(".feedback-grid");
    if (feedbackGrid) {
        const feedbackImages = [
            { src: "image/Feadback Images/Feedback 1.jpeg", alt: "Feedback 1" },
            { src: "image/Feadback Images/Feedback 2.jpeg", alt: "Feedback 2" },
            { src: "image/Feadback Images/Feedback 3.jpeg", alt: "Feedback 3" }
        ];

        feedbackGrid.innerHTML = feedbackImages.map(function (item) {
            return `
                <figure class="feedback-card" data-tilt="7">
                    <img src="${item.src}" alt="${item.alt}" loading="lazy">
                </figure>
            `;
        }).join("");
    }

    /* =========================================================
       5. RENDER CONTACT SECTIONS (booking + footer)
       ========================================================= */
    function contactLink(href, label, external) {
        if (external === false) {
            return `<a href="${href}">${label}</a>`;
        }
        return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    }

    const gmailInquiryUrl = gmailComposeUrl(
        "Session Inquiry — AIU Wellness & Consultation",
        "Hello Shristi,\n\nI would like to connect regarding an AIU Wellness & Consultation session.",
        CONTACT.email
    );

    const bookingGmailBtn = document.getElementById("bookingGmailBtn");
    if (bookingGmailBtn) bookingGmailBtn.href = gmailInquiryUrl;

    const bookingContact = document.getElementById("bookingContact");
    if (bookingContact) {
        bookingContact.innerHTML = [
            contactLink(CONTACT.whatsappUrl, "WhatsApp: " + CONTACT.whatsappLabel),
            contactLink(gmailInquiryUrl, "Gmail: " + CONTACT.email),
            contactLink(CONTACT.instagramUrl, "Instagram: " + CONTACT.instagramLabel),
            contactLink(CONTACT.youtubeUrl, "YouTube: " + CONTACT.youtubeLabel)
        ].join("");
    }

    const footerConnect = document.getElementById("footerConnect");
    if (footerConnect) {
        footerConnect.insertAdjacentHTML("beforeend", [
            contactLink(CONTACT.whatsappUrl, "WhatsApp"),
            contactLink(gmailInquiryUrl, "Gmail"),
            contactLink(CONTACT.instagramUrl, "Instagram"),
            contactLink(CONTACT.youtubeUrl, "YouTube")
        ].join(""));
    }

    /* =========================================================
       6. CENTRAL FORM LINK — sabhi book buttons ek hi source se
       ========================================================= */
    document.querySelectorAll(".js-book-link").forEach(function (link) {
        link.href = CONTACT.formUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });

    const whatsappFloat = document.getElementById("whatsappFloat");
    if (whatsappFloat) whatsappFloat.href = CONTACT.whatsappUrl;

    /* =========================================================
       7. MOBILE MENU TOGGLE
       ========================================================= */
    const mobileMenuButton = document.getElementById("mobileMenuButton");
    const navMenu = document.querySelector(".nav-menu");
    if (mobileMenuButton && navMenu) {
        mobileMenuButton.addEventListener("click", function () {
            const isOpen = navMenu.classList.toggle("active");
            mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
            mobileMenuButton.textContent = isOpen ? "✕" : "☰";
        });
        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
                mobileMenuButton.setAttribute("aria-expanded", "false");
                mobileMenuButton.textContent = "☰";
            });
        });
    }

    /* =========================================================
       8. SCROLL REVEAL ANIMATIONS (Intersection Observer)
       ========================================================= */
    const revealElements = document.querySelectorAll(".section-heading, .about-container, .feedback-section > *, .certificate-wrap, .offerings-grid, .corporate-package-box, .sadhana-disclaimer, .return-container, .booking-container, .booking-disclaimer, .faq-section > *");
    revealElements.forEach(function (el) {
        el.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        document.querySelectorAll(".reveal").forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        document.querySelectorAll(".reveal").forEach(function (el) {
            el.classList.add("visible");
        });
    }

    /* =========================================================
       9. ACTIVE NAV LINK HIGHLIGHT (scroll spy)
       ========================================================= */
    const sections = document.querySelectorAll("main section[id], main div[id]");
    const navLinks = document.querySelectorAll(".nav-menu a");

    if (sections.length && navLinks.length) {
        window.addEventListener("scroll", function () {
            let currentId = "";
            const scrollPos = window.scrollY + 120;

            sections.forEach(function (section) {
                if (section.offsetTop <= scrollPos) {
                    currentId = section.getAttribute("id");
                }
            });

            navLinks.forEach(function (link) {
                link.classList.remove("active");
                if (link.classList.contains("nav-book-button")) return;
                const href = link.getAttribute("href");
                if (href && href === "#" + currentId) {
                    link.classList.add("active");
                }
            });
        });
    }

    /* =========================================================
       10. BACK TO TOP BUTTON
       ========================================================= */
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 500) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* =========================================================
       11. FAQ ACCORDION
       ========================================================= */
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {
        question.addEventListener("click", function () {
            const item = question.closest(".faq-item");
            const answer = item.querySelector(".faq-answer");
            const isOpen = item.classList.contains("active");

            faqQuestions.forEach(function (q) {
                const i = q.closest(".faq-item");
                const a = i.querySelector(".faq-answer");
                i.classList.remove("active");
                a.style.maxHeight = null;
                q.setAttribute("aria-expanded", "false");
            });

            if (!isOpen) {
                item.classList.add("active");
                answer.style.maxHeight = answer.scrollHeight + "px";
                question.setAttribute("aria-expanded", "true");
            }
        });
    });

    /* =========================================================
       12. FOOTER YEAR AUTO-UPDATE
       ========================================================= */
    const footerYear = document.getElementById("footerYear");
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    /* =========================================================
       13. ADVANCED & 3D ENHANCEMENTS
       ========================================================= */
    const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* --- Scroll progress bar --- */
    const scrollProgress = document.getElementById("scrollProgress");
    if (scrollProgress) {
        const updateProgress = function () {
            const doc = document.documentElement;
            const h = doc.scrollHeight - window.innerHeight;
            scrollProgress.style.width = (h > 0 ? Math.min(100, window.scrollY / h * 100) : 0) + "%";
        };
        window.addEventListener("scroll", updateProgress, { passive: true });
        updateProgress();
    }

    /* --- Cursor glow spotlight --- */
    const cursorGlow = document.getElementById("cursorGlow");
    if (cursorGlow && finePointer) {
        cursorGlow.style.opacity = "1";
        window.addEventListener("pointermove", function (e) {
            cursorGlow.style.transform = "translate(" + (e.clientX - 220) + "px," + (e.clientY - 220) + "px)";
        }, { passive: true });
    }

    /* --- Hero mouse parallax (3D depth) --- */
    const heroVisual = document.querySelector(".hero-visual");
    if (heroVisual && finePointer && !reducedMotion) {
        let mx = 0, my = 0, cx = 0, cy = 0;
        window.addEventListener("pointermove", function (e) {
            mx = e.clientX / window.innerWidth - 0.5;
            my = e.clientY / window.innerHeight - 0.5;
        }, { passive: true });
        const parallaxLoop = function () {
            cx += (mx - cx) * 0.08;
            cy += (my - cy) * 0.08;
            heroVisual.style.transform = "translate3d(" + (-cx * 26) + "px," + (-cy * 26) + "px,0)";
            requestAnimationFrame(parallaxLoop);
        };
        requestAnimationFrame(parallaxLoop);
    }

    /* --- 3D Tilt on data-tilt elements --- */
    const tiltables = document.querySelectorAll("[data-tilt]");
    if (tiltables.length && finePointer && !reducedMotion) {
        tiltables.forEach(function (el) {
            el.addEventListener("pointermove", function (e) {
                const r = el.getBoundingClientRect();
                if (!r.width || !r.height) return;
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                const max = parseFloat(el.getAttribute("data-tilt") || "9");
                el.style.transform = "perspective(950px) rotateX(" + (-y * max) + "deg) rotateY(" + (x * max) + "deg) translateY(-6px)";
            }, { passive: true });
            el.addEventListener("pointerleave", function () {
                el.style.transform = "";
            });
        });
    }

    /* --- Magnetic buttons --- */
    const magneticEls = document.querySelectorAll(".js-book-link, .nav-book-button, .whatsapp-float, .primary-button, .secondary-button");
    if (magneticEls.length && finePointer && !reducedMotion) {
        magneticEls.forEach(function (el) {
            el.addEventListener("pointermove", function (e) {
                const r = el.getBoundingClientRect();
                if (!r.width) return;
                const dx = e.clientX - (r.left + r.width / 2);
                const dy = e.clientY - (r.top + r.height / 2);
                el.style.transform = "translate(" + (dx * 0.16) + "px," + (dy * 0.16) + "px)";
            }, { passive: true });
            el.addEventListener("pointerleave", function () {
                el.style.transform = "";
            });
        });
    }
});