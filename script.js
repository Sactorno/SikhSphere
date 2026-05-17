// Utilize localStorage so language choice persists across all pages automatically
let currentLanguage = localStorage.getItem("sikhSphereLang") || "en";

const translations = {
    // Punjabi Alphabet section
    "Punjabi Alphabet": "ਪੰਜਾਬੀ ਅੱਖਰ",
    "The Punjabi language is commonly written using the Gurmukhi script. These are the traditional 35 letters, often called the 35 Akhar.": "ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਆਮ ਤੌਰ ਤੇ ਗੁਰਮੁਖੀ ਲਿਪੀ ਵਿੱਚ ਲਿਖੀ ਜਾਂਦੀ ਹੈ। ਇਹ ਰਵਾਇਤੀ 35 ਅੱਖਰ ਹਨ, ਜਿਨ੍ਹਾਂ ਨੂੰ 35 ਅੱਖਰ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ।",
    "These 35 letters are the foundation of reading and writing Punjabi in Gurmukhi.": "ਇਹ 35 ਅੱਖਰ ਗੁਰਮੁਖੀ ਵਿੱਚ ਪੰਜਾਬੀ ਪੜ੍ਹਨ ਅਤੇ ਲਿਖਣ ਦੀ ਬੁਨਿਆਦ ਹਨ।",
    "Punjabi Vowels / Laga Matra": "ਪੰਜਾਬੀ ਲਗਾਂ ਮਾਤਰਾਂ",
    "Laga matra are vowel signs added to Gurmukhi letters. They change the sound of a letter. Below, each example uses the letter ਕ.": "ਲਗਾਂ ਮਾਤਰਾਂ ਗੁਰਮੁਖੀ ਅੱਖਰਾਂ ਨਾਲ ਜੋੜੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਨਿਸ਼ਾਨੀਆਂ ਹਨ। ਇਹ ਅੱਖਰ ਦੀ ਆਵਾਜ਼ ਬਦਲਦੀਆਂ ਹਨ। ਹੇਠਾਂ ਹਰ ਉਦਾਹਰਨ ਕ ਅੱਖਰ ਨਾਲ ਦਿੱਤੀ ਗਈ ਹੈ।",
    "Once you know the 35 letters, these vowels help you start reading real Punjabi words.": "ਜਦੋਂ ਤੁਸੀਂ 35 ਅੱਖਰ ਜਾਣ ਲੈਂਦੇ ਹੋ, ਇਹ ਮਾਤਰਾਂ ਤੁਹਾਨੂੰ ਅਸਲੀ ਪੰਜਾਬੀ ਸ਼ਬਦ ਪੜ੍ਹਣ ਵਿੱਚ ਮਦਦ ਕਰਦੀਆਂ ਹਨ।",

    "Mukta": "ਮੁਕਤਾ",
    "No symbol. Short “a” sound, like ka.": "ਕੋਈ ਨਿਸ਼ਾਨ ਨਹੀਂ। ਛੋਟੀ “ਅ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕ।",
    "Kanna — ਾ": "ਕੰਨਾ — ਾ",
    "Long “aa” sound, like kaa.": "ਲੰਮੀ “ਆ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕਾ।",
    "Sihari — ਿ": "ਸਿਹਾਰੀ — ਿ",
    "Short “i” sound, like ki.": "ਛੋਟੀ “ਇ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕਿ।",
    "Bihari — ੀ": "ਬਿਹਾਰੀ — ੀ",
    "Long “ee” sound, like kee.": "ਲੰਮੀ “ਈ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕੀ।",
    "Aunkar — ੁ": "ਔਂਕੜ — ੁ",
    "Short “u” sound, like ku.": "ਛੋਟੀ “ਉ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕੁ।",
    "Dulainkar — ੂ": "ਦੁਲੈਂਕੜ — ੂ",
    "Long “oo” sound, like koo.": "ਲੰਮੀ “ਊ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕੂ।",
    "Lavan — ੇ": "ਲਾਂਵਾਂ — ੇ",
    "“ay” sound, like kay.": "“ਏ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕੇ।",
    "Dulavan — ੈ": "ਦੁਲਾਂਵਾਂ — ੈ",
    "“ai” sound, like kai.": "“ਐ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕੈ।",
    "Hora — ੋ": "ਹੋੜਾ — ੋ",
    "“o” sound, like ko.": "“ਓ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕੋ।",
    "Kanaura — ੌ": "ਕਨੌੜਾ — ੌ",
    "“au” sound, like kau.": "“ਔ” ਆਵਾਜ਼, ਜਿਵੇਂ ਕੌ।",
    "Tippi — ੰ": "ਟਿੱਪੀ — ੰ",
    "Adds a nasal sound.": "ਨੱਕੀ ਆਵਾਜ਼ ਜੋੜਦੀ ਹੈ।",
    "Bindi — ਂ": "ਬਿੰਦੀ — ਂ",
    "Also adds a nasal sound.": "ਇਹ ਵੀ ਨੱਕੀ ਆਵਾਜ਼ ਜੋੜਦੀ ਹੈ।",
    "Adhak — ੱ": "ਅੱਧਕ — ੱ",
    "Doubles or stresses the next consonant sound.": "ਅਗਲੀ ਧੁਨੀ ਨੂੰ ਦੋਹਰਾ ਜਾਂ ਜ਼ੋਰਦਾਰ ਕਰਦਾ ਹੈ।",

    // Gurus section
    "The 10 Sikh Gurus": "10 ਸਿੱਖ ਗੁਰੂ",
    "The Sikh Gurus are the spiritual teachers who shaped Sikhi and guided the Sikh community.": "ਸਿੱਖ ਗੁਰੂ ਉਹ ਆਤਮਕ ਅਧਿਆਪਕ ਹਨ ਜਿਨ੍ਹਾਂ ਨੇ ਸਿੱਖੀ ਨੂੰ ਰੂਪ ਦਿੱਤਾ ਅਤੇ ਸਿੱਖ ਕੌਮ ਨੂੰ ਰਾਹ ਦਿਖਾਇਆ।",
    "1st Guru": "ਪਹਿਲੇ ਗੁਰੂ",
    "2nd Guru": "ਦੂਜੇ ਗੁਰੂ",
    "3rd Guru": "ਤੀਜੇ ਗੁਰੂ",
    "4th Guru": "ਚੌਥੇ ਗੁਰੂ",
    "5th Guru": "ਪੰਜਵੇਂ ਗੁਰੂ",
    "6th Guru": "ਛੇਵੇਂ ਗੁਰੂ",
    "7th Guru": "ਸੱਤਵੇਂ ਗੁਰੂ",
    "8th Guru": "ਅੱਠਵੇਂ ਗੁਰੂ",
    "9th Guru": "ਨੌਵੇਂ ਗੁਰੂ",
    "10th Guru": "ਦਸਵੇਂ ਗੁਰੂ",
    "Founder of Sikhi and teacher of Ik Oankar, equality, truthful living, and devotion to God.": "ਸਿੱਖੀ ਦੇ ਸੰਸਥਾਪਕ ਅਤੇ ਇਕ ਓਅੰਕਾਰ, ਸਮਾਨਤਾ, ਸੱਚੀ ਜੀਵਨ ਸ਼ੈਲੀ, ਅਤੇ ਰੱਬ ਨਾਲ ਪ੍ਰੇਮ ਦੇ ਉਪਦੇਸ਼ਕ।",
    "Strengthened the Sikh community and helped develop and promote the Gurmukhi script.": "ਸਿੱਖ ਕੌਮ ਨੂੰ ਮਜ਼ਬੂਤ ਕੀਤਾ ਅਤੇ ਗੁਰਮੁਖੀ ਲਿਪੀ ਨੂੰ ਵਿਕਸਿਤ ਅਤੇ ਪ੍ਰਚਲਿਤ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕੀਤੀ।",
    "Promoted equality, seva, langar, and rejected social discrimination.": "ਸਮਾਨਤਾ, ਸੇਵਾ, ਲੰਗਰ ਨੂੰ ਪ੍ਰਚਾਰਿਆ ਅਤੇ ਸਮਾਜਕ ਭੇਦਭਾਵ ਦਾ ਵਿਰੋਧ ਕੀਤਾ।",
    "Founded the city of Amritsar and helped grow the Sikh community.": "ਅੰਮ੍ਰਿਤਸਰ ਸ਼ਹਿਰ ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ ਅਤੇ ਸਿੱਖ ਕੌਮ ਦੇ ਵਿਕਾਸ ਵਿੱਚ ਮਦਦ ਕੀਤੀ।",
    "Compiled the Adi Granth and built Harmandir Sahib as a central place of worship.": "ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਸੰਪਾਦਨਾ ਕੀਤੀ ਅਤੇ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਨੂੰ ਕੇਂਦਰੀ ਧਾਰਮਿਕ ਸਥਾਨ ਵਜੋਂ ਬਣਾਇਆ।",
    "Taught the balance of spiritual and worldly responsibility through the idea of Miri-Piri.": "ਮੀਰੀ-ਪੀਰੀ ਦੇ ਵਿਚਾਰ ਰਾਹੀਂ ਆਤਮਕ ਅਤੇ ਦੁਨਿਆਵੀ ਜ਼ਿੰਮੇਵਾਰੀ ਦਾ ਸੰਤੁਲਨ ਸਿਖਾਇਆ।",
    "Known for compassion, humility, and service while continuing to guide the Sikh Panth.": "ਦਇਆ, ਨਿਮਰਤਾ, ਅਤੇ ਸੇਵਾ ਲਈ ਜਾਣੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਸਿੱਖ ਪੰਥ ਨੂੰ ਰਾਹ ਦਿਖਾਉਂਦੇ ਰਹੇ।",
    "Remembered for kindness, healing, and serving people during suffering and illness.": "ਦੁੱਖ ਅਤੇ ਬਿਮਾਰੀ ਦੇ ਸਮੇਂ ਲੋਕਾਂ ਦੀ ਸੇਵਾ, ਦਇਆ, ਅਤੇ ਚੰਗਿਆਈ ਲਈ ਯਾਦ ਕੀਤੇ ਜਾਂਦੇ ਹਨ।",
    "Remembered for defending religious freedom and standing against oppression.": "ਧਾਰਮਿਕ ਆਜ਼ਾਦੀ ਦੀ ਰੱਖਿਆ ਅਤੇ ਜ਼ੁਲਮ ਦੇ ਵਿਰੁੱਧ ਖੜ੍ਹੇ ਹੋਣ ਲਈ ਯਾਦ ਕੀਤੇ ਜਾਂਦੇ ਹਨ।",
    "Founded the Khalsa and declared Guru Granth Sahib Ji as the eternal Guru of the Sikhs.": "ਖਾਲਸਾ ਪੰਥ ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ ਅਤੇ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਨੂੰ ਸਿੱਖਾਂ ਦਾ ਸਦੀਵੀ ਗੁਰੂ ਘੋਸ਼ਿਤ ਕੀਤਾ।",
    "After Guru Gobind Singh Ji, the Guru Granth Sahib Ji became the eternal Guru of the Sikhs.": "ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਤੋਂ ਬਾਅਦ, ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਸਿੱਖਾਂ ਦੇ ਸਦੀਵੀ ਗੁਰੂ ਬਣੇ।",
    
    // Guru Granth Sahib Ji new card/page items
    "Eternal Guru": "ਸਦੀਵੀ ਗੁਰੂ",
    "Guru Granth Sahib Ji": "ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ",
    "The eternal, living Guru of the Sikhs, containing the spiritual wisdom of the Gurus and saints.": "ਸਿੱਖਾਂ ਦੇ ਸਦੀਵੀ, ਜਾਗਤ ਜੋਤ ਗੁਰੂ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਗੁਰੂਆਂ ਅਤੇ ਸੰਤਾਂ ਦਾ ਆਤਮਕ ਗਿਆਨ ਦਰਜ ਹੈ।",
    "The Living Guru": "ਜਾਗਤ ਜੋਤ ਗੁਰੂ",
    "In 1708, Guru Gobind Singh Ji transferred the Guruship to the holy scripture, declaring it the eternal Guru of the Sikhs. It is not just a book, but the living embodiment of the Gurus' wisdom.": "1708 ਵਿੱਚ, ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਗੁਰਗੱਦੀ ਪਵਿੱਤਰ ਗ੍ਰੰਥ ਨੂੰ ਸੌਂਪ ਦਿੱਤੀ ਅਤੇ ਇਸਨੂੰ ਸਿੱਖਾਂ ਦਾ ਸਦੀਵੀ ਗੁਰੂ ਐਲਾਨ ਦਿੱਤਾ। ਇਹ ਸਿਰਫ਼ ਇੱਕ ਕਿਤਾਬ ਨਹੀਂ ਹੈ, ਬਲਕਿ ਗੁਰੂਆਂ ਦੇ ਗਿਆਨ ਦਾ ਜਿਉਂਦਾ ਜਾਗਦਾ ਸਰੂਪ ਹੈ।",
    "Universal Message": "ਸਰਬ-ਸਾਂਝਾ ਸੰਦੇਸ਼",
    "It contains the writings of six Sikh Gurus, along with hymns from various Hindu and Muslim saints (Bhagats). This reflects the core Sikh value of equality and respect for all spiritual truths.": "ਇਸ ਵਿੱਚ ਛੇ ਸਿੱਖ ਗੁਰੂਆਂ ਦੀ ਬਾਣੀ ਦੇ ਨਾਲ-ਨਾਲ ਵੱਖ-ਵੱਖ ਹਿੰਦੂ ਅਤੇ ਮੁਸਲਮਾਨ ਸੰਤਾਂ (ਭਗਤਾਂ) ਦੀ ਬਾਣੀ ਵੀ ਸ਼ਾਮਲ ਹੈ। ਇਹ ਸਮਾਨਤਾ ਅਤੇ ਸਾਰੇ ਆਤਮਕ ਸੱਚਾਂ ਲਈ ਸਤਿਕਾਰ ਦੇ ਮੁੱਖ ਸਿੱਖ ਮੁੱਲ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।",
    "Respect and Protocol": "ਸਤਿਕਾਰ ਅਤੇ ਮਰਿਆਦਾ",
    "Sikhs treat Guru Granth Sahib Ji with the highest royal respect. It rests on a throne (Takht), is fanned with a Chaur Sahib, and has a daily routine of waking up (Prakash) and resting (Sukhasan).": "ਸਿੱਖ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦਾ ਸਭ ਤੋਂ ਉੱਚਾ ਸ਼ਾਹੀ ਸਤਿਕਾਰ ਕਰਦੇ ਹਨ। ਇਹ ਤਖ਼ਤ 'ਤੇ ਬਿਰਾਜਮਾਨ ਹੁੰਦੇ ਹਨ, ਚੌਰ ਸਾਹਿਬ ਦੀ ਸੇਵਾ ਹੁੰਦੀ ਹੈ, ਅਤੇ ਜਾਗਣ (ਪ੍ਰਕਾਸ਼) ਅਤੇ ਆਰਾਮ ਕਰਨ (ਸੁਖਾਸਣ) ਦੀ ਰੋਜ਼ਾਨਾ ਮਰਿਆਦਾ ਹੁੰਦੀ ਹੈ।",

    // Mool Mantar section
    "Mool Mantar": "ਮੂਲ ਮੰਤਰ",
    "The Mool Mantar is the opening teaching of Guru Granth Sahib Ji and one of the most important foundations of Sikhi.": "ਮੂਲ ਮੰਤਰ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੀ ਸ਼ੁਰੂਆਤੀ ਸਿੱਖਿਆ ਹੈ ਅਤੇ ਸਿੱਖੀ ਦੀ ਸਭ ਤੋਂ ਮਹੱਤਵਪੂਰਨ ਬੁਨਿਆਦਾਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ।",
    "There is One Universal Creator / One God.": "ਇੱਕ ਸਰਬ ਵਿਆਪਕ ਰਚਨਹਾਰ / ਇੱਕ ਰੱਬ ਹੈ।",
    "God’s Name is Truth / Eternal Truth.": "ਰੱਬ ਦਾ ਨਾਮ ਸੱਚ ਹੈ / ਸਦੀਵੀ ਸੱਚ।",
    "The Creator Being — the One who creates and sustains everything.": "ਰਚਨਹਾਰ ਹਸਤੀ — ਜੋ ਸਭ ਕੁਝ ਬਣਾਉਂਦਾ ਅਤੇ ਸੰਭਾਲਦਾ ਹੈ।",
    "Without fear.": "ਡਰ ਤੋਂ ਰਹਿਤ।",
    "Without hate, hostility, or enmity.": "ਨਫ਼ਰਤ, ਵੈਰ, ਜਾਂ ਦੁਸ਼ਮਣੀ ਤੋਂ ਰਹਿਤ।",
    "Timeless form — beyond death and time.": "ਅਕਾਲ ਸਰੂਪ — ਮੌਤ ਅਤੇ ਸਮੇਂ ਤੋਂ ਪਰੇ।",
    "Not born — beyond the cycle of birth.": "ਜਨਮ ਤੋਂ ਰਹਿਤ — ਜਨਮ ਮਰਨ ਦੇ ਚੱਕਰ ਤੋਂ ਪਰੇ।",
    "Self-existent — existing by itself, not created by anyone else.": "ਆਪਣੇ ਆਪ ਤੋਂ ਮੌਜੂਦ — ਕਿਸੇ ਹੋਰ ਵੱਲੋਂ ਬਣਾਇਆ ਨਹੀਂ ਗਿਆ।",
    "Known through the Guru’s grace.": "ਗੁਰੂ ਦੀ ਕਿਰਪਾ ਰਾਹੀਂ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ।",
    "Simple summary: The Mool Mantar describes the One Creator as truthful, fearless, without hate, timeless, unborn, self-existent, and known through the Guru’s grace.": "ਸੌਖਾ ਸਾਰ: ਮੂਲ ਮੰਤਰ ਇੱਕ ਰਚਨਹਾਰ ਨੂੰ ਸੱਚਾ, ਨਿਰਭਉ, ਨਿਰਵੈਰ, ਅਕਾਲ, ਅਜੂਨੀ, ਸੈਭੰ, ਅਤੇ ਗੁਰੂ ਦੀ ਕਿਰਪਾ ਰਾਹੀਂ ਜਾਣਿਆ ਜਾਣ ਵਾਲਾ ਦੱਸਦਾ ਹੈ।",

    // Topics & New Homepage section
    "What You Can Learn": "ਤੁਸੀਂ ਕੀ ਸਿੱਖ ਸਕਦੇ ਹੋ",
    "Start Learning": "ਸਿੱਖਣਾ ਸ਼ੁਰੂ ਕਰੋ",
    "Sikh Sphere is a learning hub for Punjabi language, Sikhi, Gurbani, and Sikh history.": "ਸਿੱਖ ਸਫੀਅਰ ਪੰਜਾਬੀ ਭਾਸ਼ਾ, ਸਿੱਖੀ, ਗੁਰਬਾਣੀ, ਅਤੇ ਸਿੱਖ ਇਤਿਹਾਸ ਲਈ ਇੱਕ ਸਿੱਖਣ ਵਾਲਾ ਕੇਂਦਰ ਹੈ।",
    "Choose a beginner-friendly topic below to start learning Punjabi, Sikhi, Gurbani, or Sikh history.": "ਪੰਜਾਬੀ, ਸਿੱਖੀ, ਗੁਰਬਾਣੀ, ਜਾਂ ਸਿੱਖ ਇਤਿਹਾਸ ਸਿੱਖਣਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੇ ਵਿਸ਼ਿਆਂ ਵਿੱਚੋਂ ਚੁਣੋ।",
    "Punjabi": "ਪੰਜਾਬੀ",
    "Learn basic Punjabi words, letters, meanings, and phrases.": "ਬੁਨਿਆਦੀ ਪੰਜਾਬੀ ਸ਼ਬਦ, ਅੱਖਰ, ਅਰਥ, ਅਤੇ ਵਾਕਾਂਸ਼ ਸਿੱਖੋ।",
    "Learn Gurmukhi letters, vowel marks, and basic Punjabi reading.": "ਗੁਰਮੁਖੀ ਅੱਖਰ, ਲਗਾਂ ਮਾਤਰਾਂ, ਅਤੇ ਬੁਨਿਆਦੀ ਪੰਜਾਬੀ ਪੜ੍ਹਨਾ ਸਿੱਖੋ।",
    "Gurbani": "ਗੁਰਬਾਣੀ",
    "Understand Gurbani lines, terms, and deeper meanings simply.": "ਗੁਰਬਾਣੀ ਦੀਆਂ ਲਾਈਨਾਂ, ਸ਼ਬਦਾਂ, ਅਤੇ ਡੂੰਘੇ ਅਰਥਾਂ ਨੂੰ ਸੌਖੇ ਤਰੀਕੇ ਨਾਲ ਸਮਝੋ।",
    "Mool Mantar Meaning": "ਮੂਲ ਮੰਤਰ ਦੇ ਅਰਥ",
    "Understand the Mool Mantar with Gurmukhi, pronunciation, and English meaning.": "ਗੁਰਮੁਖੀ, ਉਚਾਰਨ, ਅਤੇ ਅਰਥਾਂ ਨਾਲ ਮੂਲ ਮੰਤਰ ਨੂੰ ਸਮਝੋ।",
    "Sikh History": "ਸਿੱਖ ਇਤਿਹਾਸ",
    "Learn about the Gurus, Sikh events, and important places.": "ਗੁਰੂ ਸਾਹਿਬਾਨ, ਸਿੱਖ ਘਟਨਾਵਾਂ, ਅਤੇ ਮਹੱਤਵਪੂਰਨ ਸਥਾਨਾਂ ਬਾਰੇ ਸਿੱਖੋ।",
    "Learn the names, order, and simple history of the Sikh Gurus.": "ਸਿੱਖ ਗੁਰੂਆਂ ਦੇ ਨਾਮ, ਕ੍ਰਮ, ਅਤੇ ਸੌਖਾ ਇਤਿਹਾਸ ਸਿੱਖੋ।",
    "Explore a simple timeline of major Sikh history events.": "ਮੁੱਖ ਸਿੱਖ ਇਤਿਹਾਸਕ ਘਟਨਾਵਾਂ ਦੀ ਸੌਖੀ ਝਲਕ ਵੇਖੋ।",
    "Sikh Concepts": "ਸਿੱਖ ਵਿਚਾਰ",
    "Understand ideas like Ik Oankar, Mool Mantar, Seva, and Simran.": "ਇਕ ਓਅੰਕਾਰ, ਮੂਲ ਮੰਤਰ, ਸੇਵਾ, ਅਤੇ ਸਿਮਰਨ ਵਰਗੇ ਵਿਚਾਰਾਂ ਨੂੰ ਸਮਝੋ।",

    // Sikh History section
    "A Simple Overview": "ਇੱਕ ਸੌਖੀ ਝਲਕ",
    "Birth of Guru Nanak Dev Ji": "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦਾ ਜਨਮ",
    "Growth of the Sikh Community": "ਸਿੱਖ ਕੌਮ ਦਾ ਵਿਕਾਸ",
    "Founding of Amritsar": "ਅੰਮ੍ਰਿਤਸਰ ਦੀ ਸਥਾਪਨਾ",
    "Adi Granth Installed": "ਆਦਿ ਗ੍ਰੰਥ ਦੀ ਸਥਾਪਨਾ",
    "Shaheedi of Guru Arjan Dev Ji": "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਸ਼ਹੀਦੀ",
    "Guru Hargobind Sahib Ji and Miri-Piri": "ਗੁਰੂ ਹਰਿਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਅਤੇ ਮੀਰੀ-ਪੀਰੀ",
    "Shaheedi of Guru Tegh Bahadur Ji": "ਗੁਰੂ ਤੇਗ਼ ਬਹਾਦਰ ਜੀ ਦੀ ਸ਼ਹੀਦੀ",
    "Creation of the Khalsa": "ਖਾਲਸਾ ਦੀ ਸਥਾਪਨਾ",
    "Guru Granth Sahib Ji Becomes Eternal Guru": "ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਸਦੀਵੀ ਗੁਰੂ ਬਣੇ",
    "Banda Singh Bahadur": "ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ",
    "The Sikh Misls": "ਸਿੱਖ ਮਿਸਲਾਂ",
    "Maharaja Ranjit Singh and the Sikh Empire": "ਮਹਾਰਾਜਾ ਰਣਜੀਤ ਸਿੰਘ ਅਤੇ ਸਿੱਖ ਰਾਜ",
    "Punjab Comes Under British Rule": "ਪੰਜਾਬ ਬ੍ਰਿਟਿਸ਼ ਰਾਜ ਹੇਠ ਆਇਆ",
    "Gurdwara Reform Movement": "ਗੁਰਦੁਆਰਾ ਸੁਧਾਰ ਲਹਿਰ",
    "Partition of Punjab": "ਪੰਜਾਬ ਦੀ ਵੰਡ",
    "Sikhs Around the World": "ਦੁਨੀਆ ਭਰ ਦੇ ਸਿੱਖ",
    "Core Values Seen in Sikh History": "ਸਿੱਖ ਇਤਿਹਾਸ ਵਿੱਚ ਦਿਖਣ ਵਾਲੇ ਮੁੱਖ ਮੁੱਲ",
    "Equality": "ਸਮਾਨਤਾ",
    "Seva": "ਸੇਵਾ",
    "Courage": "ਹਿੰਮਤ",
    "Naam": "ਨਾਮ",
    "Justice": "ਇਨਸਾਫ਼",
    "Community": "ਕੌਮ",
    "Resilience": "ਦ੍ਰਿੜਤਾ",
    "Learning": "ਸਿੱਖਿਆ",
    "Why Sikh History Matters": "ਸਿੱਖ ਇਤਿਹਾਸ ਕਿਉਂ ਮਹੱਤਵਪੂਰਨ ਹੈ",

    // Footer
    "© 2026 Sikh Sphere. Built for learning.": "© 2026 ਸਿੱਖ ਸਫੀਅਰ। ਸਿੱਖਣ ਲਈ ਬਣਾਇਆ ਗਿਆ।"
};

function normalizeText(text) {
    return text.replace(/\s+/g, " ").trim();
}

function translatePage() {
    const allElements = document.querySelectorAll("h1, h2, h3, h4, p, button, a, div, span");

    allElements.forEach((element) => {
        // Skip containers that have child elements, unless they have data-en/data-pa
        const hasElementChildren = element.children.length > 0;

        if (element.dataset.en && element.dataset.pa) {
            element.textContent = currentLanguage === "pa" ? element.dataset.pa : element.dataset.en;
            return;
        }

        if (hasElementChildren) {
            return;
        }

        const originalText = element.dataset.originalText || normalizeText(element.textContent);

        if (!element.dataset.originalText) {
            element.dataset.originalText = originalText;
        }

        if (currentLanguage === "pa") {
            if (translations[originalText]) {
                element.textContent = translations[originalText];
            }
        } else {
            element.textContent = element.dataset.originalText;
        }
    });

    const languageButton = document.querySelector(".language-toggle");

    if (languageButton) {
        languageButton.textContent = currentLanguage === "pa" ? "English" : "ਪੰਜਾਬੀ";
    }
}

function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "pa" : "en";
    localStorage.setItem("sikhSphereLang", currentLanguage); // Persist user choice
    translatePage();
}

// Translate page immediately on load based on localStorage preference
document.addEventListener("DOMContentLoaded", () => {
    translatePage();
});