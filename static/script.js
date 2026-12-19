document.addEventListener("DOMContentLoaded", function () {

    const welcomeScreen = document.getElementById("welcomeScreen");
    const mainApp = document.getElementById("mainApp");
    const languageInput = document.getElementById("language");
    const changeLanguageBtn = document.getElementById("changeLanguageBtn");

    const translations = {
        English: {
            welcomeTitle: "Welcome to Smart Farming",
            welcomeSubtitle: "Please select your preferred language",
            home: "Home",
            diagnosis: "Crop Diagnosis",
            about: "About Us",
            tagline: "🌿 SMART FARMING, HEALTHIER CROPS",
            heroTitle: 'Your Crops Deserve<br><span>Better Care.</span>',
            heroDescription: "Identify crop problems early with AI. Upload a plant image or describe your symptoms and get helpful farming guidance.",
            heroButton: "Analyse My Crop →",
            diagnosisTitle: "Let's Check Your Crop Health 🌾",
            diagnosisSubtitle: "Tell us what's happening with your crop.",
            cropLabel: "1. Enter your crop name",
            cropPlaceholder: "Example: Rice, Tomato, Cotton",
            imageLabel: "2. Upload a crop image",
            symptomsLabel: "3. Describe the problem",
            symptomsPlaceholder: "Describe your crop problem...",
            analyseButton: "🌱 Analyse My Crop",
            chatTitle: "💬 Ask CropCare AI",
            chatDescription: "Ask more questions about your crop.",
            chatPlaceholder: "Type your question...",
            sendButton: "Send",
            aboutTitle: "Why CropCare AI?",
            feature1Title: "📷 Image Analysis",
            feature1Description: "Upload crop images to help identify possible problems.",
            feature2Title: "🤖 AI Assistance",
            feature2Description: "Get AI-powered explanations of possible crop issues.",
            feature3Title: "🌍 Farmer Friendly",
            feature3Description: "Access guidance in English, Telugu and Hindi.",
            footerText: "Growing a healthier agricultural future.",
            changeLanguage: "🌐 Change Language"
        },

        Telugu: {
            welcomeTitle: "స్మార్ట్ వ్యవసాయానికి స్వాగతం",
            welcomeSubtitle: "మీకు నచ్చిన భాషను ఎంచుకోండి",
            home: "హోమ్",
            diagnosis: "పంట నిర్ధారణ",
            about: "మా గురించి",
            tagline: "🌿 స్మార్ట్ వ్యవసాయం - ఆరోగ్యకరమైన పంటలు",
            heroTitle: "మీ పంటలకు<br><span>మెరుగైన సంరక్షణ.</span>",
            heroDescription: "AI సహాయంతో పంట సమస్యలను ముందుగానే గుర్తించండి. మొక్క ఫోటోను అప్‌లోడ్ చేయండి లేదా సమస్యను వివరించండి.",
            heroButton: "నా పంటను విశ్లేషించండి →",
            diagnosisTitle: "మీ పంట ఆరోగ్యాన్ని పరిశీలిద్దాం 🌾",
            diagnosisSubtitle: "మీ పంటలో ఏమి సమస్య ఉందో చెప్పండి.",
            cropLabel: "1. మీ పంట పేరు నమోదు చేయండి",
            cropPlaceholder: "ఉదాహరణ: వరి, టమాటా, పత్తి",
            imageLabel: "2. పంట ఫోటోను అప్‌లోడ్ చేయండి",
            symptomsLabel: "3. సమస్యను వివరించండి",
            symptomsPlaceholder: "మీ పంట సమస్యను వివరించండి...",
            analyseButton: "🌱 నా పంటను విశ్లేషించండి",
            chatTitle: "💬 CropCare AI ని అడగండి",
            chatDescription: "మీ పంట గురించి మరిన్ని ప్రశ్నలు అడగండి.",
            chatPlaceholder: "మీ ప్రశ్నను టైప్ చేయండి...",
            sendButton: "పంపండి",
            aboutTitle: "CropCare AI ఎందుకు?",
            feature1Title: "📷 చిత్ర విశ్లేషణ",
            feature1Description: "సమస్యలను గుర్తించడానికి పంట ఫోటోలను అప్‌లోడ్ చేయండి.",
            feature2Title: "🤖 AI సహాయం",
            feature2Description: "పంట సమస్యల గురించి AI వివరణలు పొందండి.",
            feature3Title: "🌍 రైతులకు అనుకూలం",
            feature3Description: "తెలుగు, హిందీ మరియు ఆంగ్లంలో మార్గదర్శకత్వం పొందండి.",
            footerText: "ఆరోగ్యకరమైన వ్యవసాయ భవిష్యత్తు కోసం.",
            changeLanguage: "🌐 భాష మార్చండి"
        },

        Hindi: {
            welcomeTitle: "स्मार्ट खेती में आपका स्वागत है",
            welcomeSubtitle: "कृपया अपनी पसंदीदा भाषा चुनें",
            home: "होम",
            diagnosis: "फसल की जाँच",
            about: "हमारे बारे में",
            tagline: "🌿 स्मार्ट खेती - स्वस्थ फसलें",
            heroTitle: "आपकी फसल को<br><span>बेहतर देखभाल मिले।</span>",
            heroDescription: "AI की मदद से फसल की समस्याओं को जल्दी पहचानें। पौधे की तस्वीर अपलोड करें या समस्या बताएँ।",
            heroButton: "मेरी फसल की जाँच करें →",
            diagnosisTitle: "आइए आपकी फसल की सेहत जाँचें 🌾",
            diagnosisSubtitle: "हमें बताइए कि आपकी फसल में क्या समस्या है।",
            cropLabel: "1. अपनी फसल का नाम लिखें",
            cropPlaceholder: "उदाहरण: चावल, टमाटर, कपास",
            imageLabel: "2. फसल की तस्वीर अपलोड करें",
            symptomsLabel: "3. समस्या बताएँ",
            symptomsPlaceholder: "अपनी फसल की समस्या बताएँ...",
            analyseButton: "🌱 मेरी फसल की जाँच करें",
            chatTitle: "💬 CropCare AI से पूछें",
            chatDescription: "अपनी फसल के बारे में और सवाल पूछें।",
            chatPlaceholder: "अपना सवाल लिखें...",
            sendButton: "भेजें",
            aboutTitle: "CropCare AI क्यों?",
            feature1Title: "📷 तस्वीर का विश्लेषण",
            feature1Description: "संभावित समस्याओं की पहचान के लिए फसल की तस्वीर अपलोड करें।",
            feature2Title: "🤖 AI सहायता",
            feature2Description: "फसल की समस्याओं के बारे में AI से जानकारी पाएँ।",
            feature3Title: "🌍 किसानों के लिए आसान",
            feature3Description: "अंग्रेज़ी, तेलुगु और हिंदी में मार्गदर्शन पाएँ।",
            footerText: "बेहतर कृषि भविष्य की ओर।",
            changeLanguage: "🌐 भाषा बदलें"
        }
    };

    function setLanguage(language) {

        const selected = translations[language];

        if (!selected) return;

        document.documentElement.lang =
            language === "Telugu" ? "te" :
            language === "Hindi" ? "hi" : "en";

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");

            if (selected[key]) {
                element.innerHTML = selected[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.getAttribute("data-i18n-placeholder");

            if (selected[key]) {
                element.placeholder = selected[key];
            }
        });

        languageInput.value = language;
        changeLanguageBtn.textContent = selected.changeLanguage;

        welcomeScreen.style.display = "none";
        mainApp.style.display = "block";
    }

    document.querySelectorAll(".language-btn").forEach(button => {
        button.addEventListener("click", function () {
            setLanguage(this.dataset.language);
        });
    });

    changeLanguageBtn.addEventListener("click", function () {
        mainApp.style.display = "none";
        welcomeScreen.style.display = "flex";
    });

    // CROP IMAGE PREVIEW
    const cropName = document.getElementById("cropName");
    const cropImage = document.getElementById("cropImage");
    const symptoms = document.getElementById("symptoms");
    const analyseBtn = document.getElementById("analyseBtn");
    const result = document.getElementById("result");
    const imagePreview = document.getElementById("imagePreview");

    cropImage.addEventListener("change", function () {
        imagePreview.innerHTML = "";

        const file = cropImage.files[0];

        if (file) {
            if (!file.type.startsWith("image/")) {
                showResult("Please select a valid image.", true);
                cropImage.value = "";
                return;
            }

            const img = document.createElement("img");
            img.src = URL.createObjectURL(file);
            img.style.width = "200px";
            img.style.marginTop = "10px";
            img.style.borderRadius = "10px";

            imagePreview.appendChild(img);
        }
    });

    function showResult(message, isError = false) {
        result.style.display = "block";
        result.style.padding = "20px";
        result.style.marginTop = "20px";
        result.style.borderRadius = "12px";
        result.style.whiteSpace = "pre-wrap";
        result.style.lineHeight = "1.7";
        result.style.backgroundColor = isError ? "#ffe5e5" : "#e8f5e9";
        result.style.color = isError ? "#b00020" : "#245c32";
        result.textContent = message;
    }

    // CROP ANALYSIS
    analyseBtn.addEventListener("click", async function () {

        const crop = cropName.value.trim();
        const problem = symptoms.value.trim();
        const selectedImage = cropImage.files[0];
        const selectedLanguage = languageInput.value;

        if (!crop) {
            showResult("Please enter your crop name.", true);
            cropName.focus();
            return;
        }

        if (!problem && !selectedImage) {
            showResult("Please describe your crop problem or upload an image.", true);
            return;
        }

        const formData = new FormData();

        formData.append("cropName", crop);
        formData.append("symptoms", problem);
        formData.append("language", selectedLanguage);

        if (selectedImage) {
            formData.append("image", selectedImage);
        }

        analyseBtn.disabled = true;
        analyseBtn.textContent = "🌱 Analysing...";

        showResult("🌿 CropCare AI is examining your crop...");

        try {
            const response = await fetch("/analyze", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Analysis failed.");
            }

            showResult("🌱 CROPCARE AI - DIAGNOSIS\n\n" + data.result);

        } catch (error) {
            showResult("❌ " + error.message, true);
        } finally {
            analyseBtn.disabled = false;
            analyseBtn.textContent =
                translations[languageInput.value].analyseButton;
        }
    });

});