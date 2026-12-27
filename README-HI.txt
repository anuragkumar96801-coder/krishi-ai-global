KRISHI AI STARTER — फोन से GitHub/Render पर लगाने के निर्देश

इस ZIP में:
- package.json
- server.js
- public/index.html
- .env.example

महत्वपूर्ण:
1) AI चैट और Crop Doctor चलाने के लिए Render में GEMINI_API_KEY environment variable लगानी होगी।
2) मंडी भाव अभी लाइव नहीं हैं। Agmarknet या किसी अधिकृत सरकारी डेटा स्रोत की API कनेक्शन के बिना लाइव भाव दिखाना सही नहीं होगा।
3) किसान लॉगिन और मार्केट पोस्ट अभी UI/डेमो हैं; उन्हें सक्रिय करने के लिए Supabase project, database tables और auth integration अगला चरण है।
4) API key कभी index.html या GitHub में न डालें।

Render सेटिंग:
- Service type: Web Service (Static Site नहीं)
- Build Command: npm install
- Start Command: npm start
- Environment: GEMINI_API_KEY और GEMINI_MODEL जोड़ें
- Root Directory खाली रखें (यदि files repo root में हैं)
- server.js और package.json repository के root में हों; index.html public/ के अंदर हो।
